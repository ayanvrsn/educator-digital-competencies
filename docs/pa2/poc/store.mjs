// PostgreSQL: transactional persistence adapter.
import { randomUUID } from 'node:crypto';

function toAttempt(row) {
  return {
    id: row.attempt_id, scores: row.scores, confidence: row.confidence,
    contentVersion: row.content_version, scoringVersion: row.scoring_version,
    createdAt: row.created_at instanceof Date ? row.created_at.toISOString() : row.created_at
  };
}

export function makePostgresStore(pool) {
  return {
    async saveAttempt(teacherId, key, scored) {
      // Array order and values have already been normalised by scoreAssessment.
      const payload = JSON.stringify({answers: scored.answers, confidence: scored.confidence, version: scored.contentVersion});
      const client = await pool.connect();
      let txOpen = false, unhealthy = false;
      try {
        await client.query('BEGIN ISOLATION LEVEL READ COMMITTED');
        txOpen = true;
        const inserted = await client.query(
          'INSERT INTO assessment_attempt (attempt_id,teacher_id,request_key,payload,scores,confidence,content_version,scoring_version) '
          + 'VALUES ($1,$2,$3,$4::jsonb,$5::jsonb,$6::jsonb,$7,$8) '
          + 'ON CONFLICT (teacher_id,request_key) DO NOTHING RETURNING *',
          [randomUUID(), teacherId, key, payload, JSON.stringify(scored.scores), JSON.stringify(scored.confidence), scored.contentVersion, scored.scoringVersion]
        );
        let result;
        if (inserted.rowCount === 1) {
          const r = inserted.rows[0];
          await client.query('INSERT INTO assessment_event (attempt_id,event_type) VALUES ($1,$2)', [r.attempt_id, 'attempt_recorded']);
          result = {kind: 'created', attempt: toAttempt(r)};
        } else {
          // The winner has committed by this second statement; use its new READ COMMITTED snapshot.
          const existing = await client.query(
            'SELECT *, (payload = $3::jsonb) AS same_payload FROM assessment_attempt WHERE teacher_id=$1 AND request_key=$2',
            [teacherId, key, payload]
          );
          const r = existing.rows[0];
          if (!r) throw new Error('Conflicting attempt not readable');
          result = r.same_payload ? {kind: 'replay', attempt: toAttempt(r)} : {kind: 'conflict'};
        }
        await client.query('COMMIT');
        txOpen = false;
        return result;
      } catch (err) {
        if (txOpen) {
          try { await client.query('ROLLBACK'); } catch { unhealthy = true; }
        } else { unhealthy = true; }
        throw err;
      } finally {
        client.release(unhealthy);
      }
    },
    async getAttempt(teacherId, attemptId) {
      const result = await pool.query('SELECT * FROM assessment_attempt WHERE teacher_id=$1 AND attempt_id=$2', [teacherId, attemptId]);
      return result.rowCount ? toAttempt(result.rows[0]) : null;
    }
  };
}

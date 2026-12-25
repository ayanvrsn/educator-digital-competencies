import {before,after,test} from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import pg from 'pg';
import {makePostgresStore} from '../store.mjs';
import {admin,answers,launch,teacherB} from './helpers.mjs';

const cs=process.env.PA2_DATABASE_URL;
if(!cs) throw new Error('Use a disposable local pa2_demo PostgreSQL database. See README.');
const url=new URL(cs);
if(url.search||url.hash||!['127.0.0.1','localhost','[::1]'].includes(url.hostname)||url.pathname!=='/pa2_demo'){
  throw new Error('Do not run test setup against any other database.');
}
// The schema name is generated locally with a fixed prefix and hex-only suffix.
const schema='pa2_test_'+randomBytes(8).toString('hex');
let owner,pool,api,created=false;

before(async()=>{
  owner=new pg.Pool({connectionString:cs,connectionTimeoutMillis:3000,max:2});
  await owner.query('CREATE SCHEMA '+schema);
  created=true;
  pool=new pg.Pool({connectionString:cs,connectionTimeoutMillis:3000,max:5,options:'-c search_path='+schema});
  await pool.query(await readFile(new URL('../schema.sql',import.meta.url),'utf8'));
  api=await launch(makePostgresStore(pool));
});

after(async()=>{
  try {
    if(api)await api.close();
    if(pool)await pool.end();
    if(created)await owner.query('DROP SCHEMA '+schema+' CASCADE');
  } finally { if(owner)await owner.end(); }
});

test('TC02+TC10: simultaneous retries leave one attempt and event, then detect changed payload',async()=>{
  const opts={key:'persistent-retry',body:answers()};
  const rs=await Promise.all([api.request('/attempts',opts),api.request('/attempts',opts)]);
  assert.deepEqual(rs.map(r=>r.status).sort(),[200,201]);
  const rows=await Promise.all(rs.map(r=>r.json()));
  assert.equal(rows[0].id,rows[1].id);
  assert.deepEqual(rows[0].scores,{M1:1,M2:1,M3:1});
  const db=await pool.query('SELECT count(*)::int AS count FROM assessment_attempt a JOIN assessment_event e USING(attempt_id) WHERE teacher_id=$1 AND request_key=$2',['teacher-a',opts.key]);
  assert.equal(db.rows[0].count,1);
  const changed=answers();changed.answers[0].optionIndex=1;
  assert.equal((await api.request('/attempts',{...opts,body:changed})).status,409);
});

test('TC01: ownership is enforced on a PostgreSQL-backed lookup',async()=>{
  const first=await api.request('/attempts',{key:'private-attempt',body:answers()});
  assert.equal(first.status,201);
  const {id}=await first.json();
  assert.equal((await api.request('/attempts/'+id)).status,200);
  assert.equal((await api.request('/attempts/'+id,{token:teacherB})).status,404);
  assert.equal((await api.request('/attempts/'+id,{token:admin})).status,403);
  const independent=await api.request('/attempts',{key:'private-attempt',body:answers(),token:teacherB});
  assert.equal(independent.status,201);
  assert.notEqual((await independent.json()).id,id);
});

test('TC10: event write error rolls back the attempt; unchanged retry can succeed',async()=>{
  const opts={key:'rollback-case',body:answers()};
  await pool.query("ALTER TABLE assessment_event ADD CONSTRAINT test_force_failure CHECK (event_type <> 'attempt_recorded') NOT VALID");
  try {
    assert.equal((await api.request('/attempts',opts)).status,503);
    const r=await pool.query('SELECT count(*)::int AS count FROM assessment_attempt WHERE teacher_id=$1 AND request_key=$2',['teacher-a',opts.key]);
    assert.equal(r.rows[0].count,0);
  } finally { await pool.query('ALTER TABLE assessment_event DROP CONSTRAINT test_force_failure'); }
  const retry=await api.request('/attempts',opts);
  assert.equal(retry.status,201);
  const {id}=await retry.json();
  const r=await pool.query('SELECT count(*)::int AS count FROM assessment_event WHERE attempt_id=$1',[id]);
  assert.equal(r.rows[0].count,1);
});

CREATE TABLE IF NOT EXISTS assessment_attempt (
  attempt_id uuid PRIMARY KEY,
  teacher_id text NOT NULL,
  request_key text NOT NULL CHECK (length(request_key) BETWEEN 8 AND 80),
  payload jsonb NOT NULL,
  scores jsonb NOT NULL,
  confidence jsonb NOT NULL,
  content_version text NOT NULL,
  scoring_version text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (teacher_id, request_key)
);

CREATE TABLE IF NOT EXISTS assessment_event (
  attempt_id uuid PRIMARY KEY REFERENCES assessment_attempt(attempt_id) ON DELETE CASCADE,
  event_type text NOT NULL CHECK (event_type = 'attempt_recorded')
);

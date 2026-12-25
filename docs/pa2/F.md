# F. Can a teacher retry a private diagnostic safely?

[Run instructions](poc/README.md) · [Execution log](F-tests.txt) · [Schema](poc/schema.sql)

The 25 December 2026 run used Node 24.24.0, an isolated PostgreSQL 17.12 cluster on loopback and Chrome 159. The local handler authenticates opaque bearer tokens for teacher-a, teacher-b and admin-a. It derives the owner from the session. The three identities are synthetic. Sign-up and password authentication are future work.

| Sketch 4 pass condition | Observed evidence | Outcome |
|---|---|---|
| One attempt after replay | Two concurrent POSTs produced 201 and 200, the same ID and one attempt joined to one event. Changed data under that key produced 409. | Pass |
| Deny another user | Owner GET returned 200, second teacher 404 and administrator 403. The second teacher could create a different attempt under the same key. | Pass |
| No partial write | A temporary failing constraint on assessment_event produced 503. The browser test counted zero attempts and zero events before retry. | Pass |
| Draft remains visible | At 360 CSS px all nine answer selections and three confidence values survived the 503. An unchanged retry returned 201 and another replay 200. All three requests used one key. Final counts were one and one. | Pass |

Three [integration tests](poc/test/postgres.test.mjs) and one [browser test](poc/test/browser-smoke.mjs) exercised the database. Five [HTTP checks](poc/test/http.test.mjs) use a stand-in store. The separate 28 domain tests include a 512-case recommendation check. These counts describe different layers.

**Decision.** Keep the transaction and key pair in ADR-02. Use the same key until the input or identity changes. Before integration, test actual session expiry and progress updates. A reload discards this browser draft. The results say nothing about full access control, the slow-link target or teaching outcomes.

The [Chrome replay](F-replay.png) also records a separate run through server.mjs with a random teacher session. The first POST returned 201 and the second returned 200 with the same ID.

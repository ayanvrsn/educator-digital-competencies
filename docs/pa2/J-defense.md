# Individual design review

Target 5 minutes including pointing to the figure and showing the replay. Rehearse once with a timer. Use a local copy of F-replay.png if the service is unavailable. Avoid displaying the session tokens.

## 1. 0:00–0:15
My name is Ayan Abilbek, from SE-2401. My supervisor is Aliya Katyetova. My project helps teachers practise digital teaching skills. I focused this review on what happens when a teacher presses Save twice.

## 2. 0:15–0:48
A teacher may know a digital tool but still need an example of how to use it in a lesson. My first question is how to connect a diagnostic to practice. The second is how teachers use that path and whether their work changes. They can skip the diagnostic. After a lesson they submit an example, and an administrator can ask for a revision. The four discussions informed the design. A pilot is still ahead.

## 3. 0:48–1:20
I kept all twenty original requirements. Sixteen are essential. Take FR03. Teacher A sends nine answers and three separate confidence ratings. Repeating the same request must return the original attempt ID. I can follow that requirement to EDU-23, then to Server and PostgreSQL, and finally to TC02. To test a failure between writes I also need TC10. The scores do not depend on confidence.

## 4. 1:20–1:50
On this diagram WebUI sends the answers and a key. Server gets the teacher identity from the session and checks the answers. PostgreSQL stores an attempt and an event together. The risky moment is after the first write. The second write could fail or the browser could miss a reply. The local version uses a small Node service. The target uses Next.js.

## 5. 1:50–2:30
I kept one application because the teacher and administrator need the same access checks. A separate API could help another client later. For retries I considered a separate cache. A key might remain in that cache even when the database write fails. Keeping both writes and the unique key together avoids that gap. A concurrent request may have to wait. For recommendations I used the lowest incomplete score. Teachers can still choose another module.

## 6. 2:30–3:15
Here is the actual browser reply. I forced the event insert to fail. The response was 503. The database had no attempt or event, but all twelve selections stayed visible. The next click created the attempt and the third confirmed it. All three requests used one key. Teacher B received 404 on A’s record. The administrator received 403. Four tests used PostgreSQL, including the browser test. The other five HTTP tests used a substitute. This checks temporary sessions only.

## 7. 3:15–3:50
My largest remaining risk is connecting real login and private history. I kept the Sketch estimate of sixteen hours. At four thousand tenge per hour, that gives sixty-four thousand tenge of possible rework. Multiplying by my planning probability of sixty percent gives thirty-eight thousand four hundred. The rate is an assumption. If a repeat creates a second record, I stop integration and rerun the ownership and rollback checks.

## 8. 3:50–4:35
I can work seven hours per week. Across seven weeks I have forty-nine hours. Thirty-nine cover Must items, five cover the report and rehearsal, and five cover delays. This works only if I reuse the tested rules and keep lessons short. My midterm target is a private diagnostic. By the final review I want the teacher and administrator to finish the feedback path. If I lose a week, I would request approval to seed fixed content and defer the editor. I have not made that cut.

## 9. 4:35–5:00
For the requirements I linked a user need to an observable check. For the architecture I showed the same retry as messages and stored records. My next step is to confirm the rules for storing teacher records with my supervisor before I collect any pilot data.

## Questions to practise

- **8 points. Where is the backlog?** Open B.md, then the EDU-23 link and H.csv. Its description already includes FR03. PA2 ordering and hours are local proposals. W27 and EDU-27 are different identifiers.
- **What would fail FR04?** With M1 completed and scores 1, 1, 2, choosing M1 is wrong. M2 should win. The local handler assumes none complete. The domain tests vary that set.
- **10 points. Is HTTP 200 enough?** No. Compare the ID and count both tables. Change one answer under the old key and expect 409. A different teacher has a separate key space.
- **How did you force the fault?** Open poc/test/browser-smoke.mjs. A temporary CHECK rejects the event after the first insert. ROLLBACK removes the first row. Remove the constraint only in that test schema and retry.
- **Why 404 and 403?** A teacher receives the same answer for a missing or foreign ID. An administrator cannot use the teacher endpoint. Registration, session expiry and protected feedback remain untested.
- **12 points. Why not add the Should work?** Its ten hours would consume writing and contingency. A full 16-hour integration loss leaves 11 hours beyond contingency. Replan with the supervisor.
- **How credible is the cost?** The draft supplies a scenario rate. At half the rate R-01 becomes KZT 19,200. The order stays the same.
- **Does the application improve teaching?** The software checks cannot answer RQ2. The proposed evaluation needs permission, consenting educators and comparable tasks.

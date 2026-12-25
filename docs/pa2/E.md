# E. Architecture decisions

## ADR-01. One application for teacher and administrator actions

**Context.** FR01, FR02, FR07, FR09, NFR01 and NFR06 require a single ownership policy across sign-in, scores and feedback. One developer has seven hours a week.

**Options.** A Next.js application can host the React views and [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) together. A separate React client and NestJS API would let another client reuse an independently released service. That choice also requires two configurations, a versioned client contract and integration checks across releases.

**Decision.** Use one modular application for the MVP. Reuse the TypeScript scoring functions behind Server. Keep scoring keys out of WebUI and apply the same session guard to reads and writes. A teacher must have access to personal history without gaining access to other teachers’ attempts.

**Consequences.** Both roles deploy together. A change to publishing can force another teacher-flow regression run. Revisit separation if the project gains an independently released client. The local HTTP experiment tests this boundary only.

## ADR-02. Store the attempt and event atomically

**Context.** FR03, NFR01 and NFR05 require the teacher to retry after a failed response without duplicating a result.

**Options.** Use a PostgreSQL unique pair and one transaction, or reserve a key in Redis and store the result separately in PostgreSQL. Redis could reject a duplicate early. It also leaves a recovery problem if the reservation survives a failed write or expires after a successful one.

**Decision.** Use UNIQUE (teacher_id, request_key), [INSERT ON CONFLICT](https://www.postgresql.org/docs/17/sql-insert.html) and a [transaction](https://www.postgresql.org/docs/17/tutorial-transactions.html). A second statement compares the stored normalised payload after a conflict. Return 200 for equality or 409 for changed data. Teacher B can reuse the same key independently. An event failure rolls the attempt back. See [F](F.md).

**Consequences.** Concurrent saves can wait. The request key and payload consume space for the lifetime of the attempt. A new content version can invalidate a delayed retry during validation. Before production, retain the supported question version through the retry window and define deletion behaviour.

## ADR-03. Explain the first suggested module

**Context.** FR02 and FR04 require separate confidence ratings and a reason for the recommendation. A teacher may already have completed one topic.

**Options.** The teacher can choose a topic from a fixed catalogue with no ranking, or the application can order incomplete topics by their scenario scores. The first option needs no assessment and works well for direct access. It cannot explain which score deserves attention.

**Decision.** Use the existing [recommendModule](../../src/domain/recommendations.ts) rule when scores are available. Retain free choice. For scores 1, 1, 2 with M1 complete, suggest M2 because it has the lowest remaining score. With no completions the same tie goes to M1. Without scores show the catalogue.

**Consequences.** Three questions per topic give few score levels and ties are common in the input space. The fixed order can favour M1. It is a transparent suggestion with a manual override. The 512-case test checks ordering only. Educational value needs a separate study.

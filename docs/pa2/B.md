# B. Ordered product backlog

One row is a separately estimated requirement within an existing issue. Hours are incremental, including its focused check. A shared issue has one estimate per distinct slice. Sum slices once. The first 16 rows form the 39 h MVP. The four Should items need another 10 h outside the commitment.

| Order | Work | Item | Stage | Priority | Hours | Sprint |
|---|---|---|---|---|---|---|
| 1 | FR01 Account access and roles | [EDU-22](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-22/W22-Implement-teacher-and-administrator-authentication) | Backlog | Must | 4 | S1 |
| 2 | NFR06 Reproducibility | [EDU-37](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-37/W38-Prepare-reproducible-application-setup-and-staging-deployment) | Backlog | Must | 2 | S1 |
| 3 | NFR07 Privacy | [EDU-33](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-33/W33-Implement-teacher-data-export-and-deletion-request) | Backlog | Must | 1 | S1 |
| 4 | FR02 Initial assessment | [EDU-23](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-23/W23-Implement-diagnostic-questions-scoring-and-attempt-history) | Develop | Must | 2 | S2 |
| 5 | FR03 Scores and history | [EDU-23](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-23/W23-Implement-diagnostic-questions-scoring-and-attempt-history) | Develop | Must | 2 | S2 |
| 6 | NFR05 Data integrity | [EDU-26](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-26/W26-Create-PostgreSQL-schema-and-migration-workflow) | Backlog | Must | 2 | S2 |
| 7 | FR04 Explainable recommendation | [EDU-29](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-29/W29-Recommend-a-starting-module-from-diagnostic-results) | Develop | Must | 1 | S2 |
| 8 | FR05 Three learning modules | [EDU-28](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-28/W27-Build-the-three-module-catalogue-and-lesson-screens) | Backlog | Must | 4 | S3 |
| 9 | FR09 Content administration | [EDU-27](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-27/W28-Implement-versioned-content-publishing-for-administrators) | Backlog | Must | 3 | S3 |
| 10 | FR06 Practical submission | [EDU-30](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-30/W30-Save-and-submit-practical-work-for-review) | Backlog | Must | 4 | S4 |
| 11 | FR07 Rubric feedback | [EDU-31](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-31/W31-Review-practical-work-with-a-rubric-and-feedback) | Backlog | Must | 3 | S4 |
| 12 | FR08 Progress | [EDU-32](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-32/W32-Show-persistent-learning-progress-and-review-states) | Backlog | Must | 2 | S5 |
| 13 | FR10 Data control | [EDU-33](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-33/W33-Implement-teacher-data-export-and-deletion-request) | Backlog | Must | 3 | S5 |
| 14 | NFR01 Access control | [EDU-22](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-22/W22-Implement-teacher-and-administrator-authentication) | Backlog | Must | 2 | S5 |
| 15 | NFR02 Accessibility | [EDU-36](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-36/W36-Test-keyboard-access-and-responsive-layouts) | Backlog | Must | 2 | S6 |
| 16 | NFR03 Responsive layout | [EDU-36](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-36/W36-Test-keyboard-access-and-responsive-layouts) | Backlog | Must | 2 | S6 |
| 17 | FR11 Resume and recover | [EDU-30](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-30/W30-Save-and-submit-practical-work-for-review) | Backlog | Should | 2 | Later |
| 18 | FR12 Pilot export | [EDU-34](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-34/W34-Export-anonymised-pilot-data-with-consent-controls) | Backlog | Should | 3 | Later |
| 19 | NFR04 Performance target | [EDU-38](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-38/W37-Measure-performance-and-verify-backup-recovery) | Backlog | Should | 3 | Later |
| 20 | NFR08 Recovery | [EDU-38](https://ayan-educator-diploma.youtrack.cloud/issue/EDU-38/W37-Measure-performance-and-verify-backup-recovery) | Backlog | Should | 2 | Later |

## Board audit

Read-only YouTrack REST query on 25 Dec 2026, Astana time, project EDU, first 50 issues, fields idReadable, summary, description, customFields(name,value(name)). All 40 issue IDs and local W prefixes matched [issue-map.csv](../../project-management/issue-map.csv). [Snapshot](B-board.csv) preserves Stage, native priority and literal requirement IDs in descriptions. EDU-8 through EDU-12 are in Review. EDU-23 and EDU-29 are in Develop. EDU-22 and EDU-26 through EDU-40 except EDU-29 are in Backlog. Stage is the live state field. W27 maps to EDU-28, W28 to EDU-27, W37 to EDU-38 and W38 to EDU-37.

All mapped issues already mention the stated IDs. The estimates, ordering and MoSCoW labels are proposed here. No live edits were made. [Edit sheet](B-edits.csv) groups the proposed additions by existing ID. Check the summary and Stage, then append or replace just the PA2 paragraph in the description. Leave native Priority, Stage, history and links unchanged. Do not import as new issues. EDU-35 coordinates TC01–TC07 and TC10 across issues. EDU-8/9/10/11/12 remain historical requirements, view, UX and verification reviews. EDU-24/39/40 depend on a separately authorised pilot.

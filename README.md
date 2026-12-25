# Development of Web Application for Enhancing Digital Competencies of School Educators

Individual diploma project by **Ayan Abilbek**, SE-2401, Software Engineering, Astana IT University. Supervisor: **Aliya Katyetova**.

The application is intended to help school educators move from an initial assessment to short learning modules, practical work and visible progress. The three initial topics are digital resource creation, online assessment and responsible resource management. The expected outcome is an implemented and evaluated prototype; improved learning has not yet been demonstrated.

## Current status

23 October 2026: the first-submission report, diagrams and local HTML prototype are prepared. TypeScript functions now validate and score the diagnostic (EDU-23) and select an explainable starting module (EDU-29). These functions are tested independently; the prototype is not yet connected to them. API handlers, authentication and PostgreSQL persistence remain to be built. Teacher interviews, learning outcomes and substantive supervisor review are still outstanding. The signed/forwarded Justification is preserved privately outside this repository.

All implementation and documentation responsibilities belong to Ayan. The supervisor reviews scope, competence mapping and evaluation. Committee access is a project-review permission and does not authorise access to participant records.

## Scope and technology

Teacher/admin accounts, an initial assessment, three modules, practical submissions, rule-based recommendations and progress. Proposed implementation stack: Next.js, React, TypeScript, PostgreSQL. No AI tutor, school-record integration or formal competence certification is in scope. The present prototype uses plain HTML/CSS/JavaScript solely to make the design reviewable.

## Materials

- [Consolidated report](docs/First_Submission_Report.pdf)
- [Report in HTML](docs/report-gost.html)
- [Architecture diagrams and editable SVG sources](diagrams/)
- [Interactive UX prototype](prototype/index.html)
- [Requirements](docs/requirements.csv) and [test plan](docs/test-plan.csv)
- [Authentic YouTrack screenshots PDF](docs/YouTrack_Task_Screenshots.pdf)
- [Work breakdown](project-management/tasks.csv) and [YouTrack import preparation](project-management/youtrack-import.csv)

Repository: https://github.com/ayanvrsn/educator-digital-competencies (private).

Tracker: https://ayan-educator-diploma.youtrack.cloud/projects/EDU. Both were created on 22 October 2026. Recipient access is pending account details. The mapping from local W01-W40 planning references to actual YouTrack issues is in project-management/issue-map.csv.

Repository baseline: `main` contains the report, diagrams, prototype, tracker evidence and the first domain functions. [PR #1](https://github.com/ayanvrsn/educator-digital-competencies/pull/1) records the initial integration. This code integration does not constitute supervisor approval or final diploma submission.

## Run the code checks

Use Node.js 24.19.0 (also recorded in `.nvmrc`), then run from the repository root:

```sh
npm ci
npm run check
```

This runs the TypeScript compiler and 28 domain tests, including all 512 combinations of valid topic scores and completion states for the recommendation rule. GitHub Actions runs the same checks on pushes and pull requests. No database or credentials are needed for these tests. See [implementation details](src/README.md) and [verification scope](tests/README.md).

## Open the prototype

Open `prototype/index.html` in a browser, or run from this directory:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8765/prototype/`. State exists only in memory and is cleared on reload. Enter synthetic examples only. The administrator switch is a design demonstration, not authentication. This preview runs separately from the TypeScript domain functions.

## Review workflow

Use one permanent repository. Develop in task branches and use pull requests. Put the real tracker ID in the branch, commit and PR description; link the PR back to its task. Keep main as the reviewed baseline and request selected significant reviews from the supervisor at agreed checkpoints. Record work honestly from the actual start date. Do not backdate commits or fabricate review activity.

The live form requires `prob-period-1`; the DOCX says `pre-defense-1`. Create both immutable tags on the same exact submission commit only after the revision, access and required evidence are final. Use the `prob-period-1` URL in the form. The current review draft is not a tagged submission. See `project-management/submission-checklist.txt`.

## Privacy

Never commit secrets, signed personal eligibility documents, identifiable interviews or pupil records. Example configuration contains placeholders only. Store consent and participant contact keys separately from anonymised analysis.

The backlog now contains 40 actual issues: 30 tagged Diploma (research, design, application development, tests and evaluation) and 10 tagged Submission. The main board filters Diploma. The 19 later tasks have no due dates because the university has not yet announced the pre-defence/defence calendar. See project-management/backlog-guide.txt.

The consolidated report is formatted using GOST 7.32-2017 presentation rules: Times New Roman, 14 pt, 1.5 line spacing, prescribed margins, numbered tables/figures/citations and a linked contents list. The 63-page PDF includes the 11 required sections and appendices with authentic tracker screenshots, observed prototype checks and all 40 work items. It is the analysis/design snapshot prepared before the domain-code commits; current implementation progress is recorded in YouTrack and [the development record](project-management/development-record.md). See tools/README.md for rebuilding. Formatting does not close the missing primary-evidence or supervisor-feedback requirements.

## December PA2 design review

See [docs/pa2](docs/pa2/README.md) for the individual review and [local experiment instructions](docs/pa2/poc/README.md) for the synthetic PostgreSQL test. The October implementation notes describe the earlier baseline. The new PoC is separate from prototype/ and does not establish a completed application or teacher pilot.

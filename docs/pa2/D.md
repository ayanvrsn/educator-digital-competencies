# D. Architecture views

## People and system boundary

![C4 context](diagrams/context.png)

The teacher can start with a scenario or go straight to a lesson. Administrators can review submitted practice. Their role does not grant access to private diagnostic results. No LMS connection or third-party recommendation service is needed.

## Runtime responsibilities

![C4 containers](diagrams/container.png)

WebUI is the browser. Server validates the session and obtains the teacher ID from it. PostgreSQL stores both rows in one transaction. The React interface and Next.js handlers are the target. In the local test WebUI is demo.html, Server is makeServer in http.mjs with server.mjs as the entry point, and makePostgresStore in store.mjs uses PostgreSQL through pg. The comments in each file identify these names. See [ADR-01](E.md).

## A complete failure and retry

![UML sequence](diagrams/sequence.png)

The Server calls scoreAssessment before writing and recommendModule after the store returns. The recovery branch ends with a visible recommendation. If a reply is lost after commit, the same teacher and unchanged payload can recover the ID with 200. A different payload under the old key returns 409. A teacher looking up another teacher’s ID receives 404.

## Versions and ownership

![UML data model](diagrams/data.png)

Read each association from its label. For example, many submissions can use one module version. The current [schema](poc/schema.sql) has one event per successfully committed attempt. The foreign key alone prevents an orphan event. The transaction also prevents committing an attempt without its event. Target reviews reference the submitting teacher via Submission and record the administrator ID. Progress is unique per teacher and module. The assessment content version identifies the question set. The local endpoint does not yet read the completed-module set or store a historical recommendation.

Edit diagrams/draw.py and run python3 diagrams/draw.py, then node poc/render.mjs from this folder after installing the PoC dependencies. SVG sources and PNG exports are included.

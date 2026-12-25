# I. Standards and national review

I used public scope descriptions. The links below show how I applied them. No clause-level conformity or certification is claimed.

| Source and scope | Project selection | How to inspect the evidence |
|---|---|---|
| [ISO/IEC/IEEE 29148:2018](https://www.iso.org/standard/72089.html) addresses requirements processes and the contents of requirements information items. | A teacher needs a safe retry. Sketch R4 becomes FR03 with a measurable identity check. | Compare A.md and H.csv with EDU-23 and TC02. Read both returned IDs, then count stored attempts. |
| Same requirements overview | R13 becomes NFR01. The access boundary is testable for two different teachers. | Check EDU-22 and TC01. F.md establishes one lookup. Test all other protected operations separately. |
| [ISO/IEC/IEEE 42010:2022](https://www.iso.org/standard/74393.html) addresses architecture descriptions, viewpoints and model kinds. | Teacher and administrator responsibilities constrain the context view. A maintainer needs the runtime boundary. | D.md context and container views identify people, WebUI, Server and PostgreSQL. Compare FR01 and NFR01 with ADR-01. |
| Same architecture overview | A tester needs the message order on retry. A developer needs ownership and version relationships. | Compare the UML sequence and data model against FR03, NFR05, ADR-02 and poc/schema.sql. Only the two assessment tables exist today. |

## Consultation status

Pending. No date, confirmation or supervisor opinion is recorded. Candidate for discussion: Kazakhstan Law No. 94-V on personal data and their protection, [official register entry](https://old.adilet.zan.kz/rus/docs/Z1300000094/info). This identifies a source to check. It does not resolve applicability.

Question for Aliya Katyetova: “Which Kazakhstan requirements, national standards and AITU research procedures apply to this teacher-only diagnostic? Before recruitment, can we confirm the responsible operator, consent text, hosting location, retention period, deletion log, pseudonymous export rules and whether ethics approval is needed?”

Keep the exercise synthetic and the research export closed. After consultation record date, participants, source and edition, applicable decision, required change and follow-up evidence for FR10, FR12 and NFR07. Do not publish private correspondence.

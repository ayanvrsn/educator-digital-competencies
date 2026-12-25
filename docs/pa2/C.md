# C. Risk register

I use a planning value of KZT 4,000 per hour from the supplied PA2_Educator_Package.zip, docs/pa2/C-risk-register.md. This keeps the original estimate comparable across revisions. One seven-hour week is valued at KZT 28,000. The rate is a scenario input. I have no payroll, contractor fee or hosting invoice to report. Halving the rate halves every exposure and leaves the order unchanged.

Project Sketch 3 supplies 16, 10 and 12 hours. The fourth allowance is one work week plus one hour to recheck the fixtures. Probabilities carry over from the draft as judgments for the remaining integration period. I keep the integration estimate conservative because the PoC used temporary sessions. None of these figures measures an actual loss.

| Rank and risk | Cause and consequence | Probability | Conditional impact | Probability × impact in KZT | Owner | Trigger and response |
|---|---|---:|---|---|---|---|
| 1 R-01 | Login and database integration fail together, blocking reliable private history | 60% | 16 h × 4,000 = 64,000 KZT | 0.60 × 64,000 = 38,400 | Ayan Abilbek | If a replay duplicates a row or another teacher can read it, stop integration. Run TC01 and TC10 on synthetic fixtures. Compare the session owner, key and transaction log. Reopen the flow only after both checks pass. |
| 2 R-03 | An extra feature takes time from required reviews and creates rework | 35% | 12 h × 4,000 = 48,000 KZT | 0.35 × 48,000 = 16,800 | Ayan Abilbek | At Friday review, if remaining Must work plus preparation exceeds remaining capacity, freeze optional work. Re-estimate unfinished slices. Request the FR09 cut in G.md if needed and update scope before resuming. |
| 3 R-02 | Teachers or supervisor unavailable, delaying pilot feedback | 40% | 10 h × 4,000 = 40,000 KZT | 0.40 × 40,000 = 16,000 | Ayan Abilbek | Five working days before review without a booking, offer written review and new dates. Keep tests synthetic and record missing feedback. |
| 4 R-04 | Personal details enter a practice example and require containment | 25% | 8 h × 4,000 = 32,000 KZT | 0.25 × 32,000 = 8,000 | Ayan Abilbek | On identifying pupil details, close access and pause export. Follow the university incident process, replace fixtures and check access before reopening. |

The Sketch also allowed a week of calendar delay for R-01. At seven hours per week, 16 hours would take more than two whole weeks if all work were sequential. Even the five-hour reserve leaves eleven hours exposed. Escalate that case to the supervisor for replanning. The figures cover rework only. They exclude the harm of a disclosure. Risks may overlap.

"""Rebuild the SRS, backlog, edit sheet, trace matrix and sprint plan using only Python 3."""
import csv, pathlib, os
os.chdir(pathlib.Path(__file__).resolve().parent)
def read(f):return list(csv.DictReader(open(f,encoding="utf-8-sig")))
def save(f,s):pathlib.Path(f).write_text(s.strip()+'\n')
def tab(a,cols):
 return '| '+' | '.join(cols)+' |\n|'+'---|'*len(cols)+'\n'+''.join('| '+' | '.join(str(r[c]) for c in cols)+' |\n' for r in a)
def check(f,a):
 with open(f,'w',newline='') as stream:
  w=csv.DictWriter(stream,a[0].keys(),lineterminator='\n');w.writeheader();w.writerows(a)
rs=read('requirements.csv')
board={x['Issue']:x for x in read('B-board.csv')}
base=read('../requirements.csv')
assert len(rs)==20 and {r['ID'] for r in rs}=={r['ID'] for r in base}
assert len(board)==40 and len(set(x['Local'] for x in board.values()))==40
assert set(' '.join(r['Sketch'] for r in rs).split())=={'R'+str(i) for i in range(1,16)}|{'PA1'}
assert {r['Test'] for r in rs}=={r['Test ID'] for r in read('../test-plan.csv')}
for i,r in enumerate(rs,1):
 b=board[r['Issue']]
 assert all(r.values()) and r['ID'] in b['Explicit IDs'].split() and r['Priority']==next(v['Priority'] for v in base if v['ID']==r['ID'])
 assert all(c in ['WebUI','Server','PostgreSQL'] for c in r['Component'].split(' / '))
 r.update(Order=i,Stage=b['Stage'],Item='['+r['Issue']+']('+b['URL']+')',Work=r['ID']+' '+r['Title'])
must=[r for r in rs if r['Priority']=='Must']
def hours(a):return sum(int(r['Hours']) for r in a)
assert must==rs[:16] and hours(must)==39 and hours(rs)==49
save('A.md',"""# A. Software requirements specification

The teacher can register, take a diagnostic or open a lesson directly, practise and read feedback. The administrator publishes versions and reviews work. The first ten FRs cover both paths. Each row requires every condition in its test to pass. An unexecuted test remains open.

The IDs and priorities follow [the original specification](../requirements.csv). Sketch 2 adds explicit checks to those IDs. PA1 marks a retained requirement without a direct Sketch 2 number. The three topics are digital resources, online assessment and responsible resource management. No certification, pupil accounts, external LMS integration or AI tutor.

"""+tab(rs,['ID','Type','Priority','Title','Pass if','Test','Sketch'])+"""
## Test protocol

Use the methods in [TC01–TC11](../test-plan.csv) and the extra assertions above. Reset fixtures between cases. Use two synthetic teachers, one invited administrator, v1/v2 content, separate consent flags and new request keys except on replay. Capture observed versus expected values and a defect ID for each failure. TC07 also inspects the field list and deletion log. TC09 times first readable lesson text from navigation with cache disabled. TC10 covers both atomic writes and separate backup restoration. Check keyboard operation, visible focus, labels and error identification against selected [WCAG 2.2](https://www.w3.org/TR/WCAG22/) criteria 2.1.1, 2.4.7, 3.3.1 and 3.3.2.

FR06 covers retry in the current page. FR11 adds recovery after sign-out. NFR04 includes the slow link goal as a Should. Pilot export stays disabled until FR12 passes. [F](F.md) covers only part of TC01, TC02 and TC10. The earlier domain checks support TC02 and TC03.""")
save('B.md',"""# B. Ordered product backlog

One row is a separately estimated requirement within an existing issue. Hours are incremental, including its focused check. A shared issue has one estimate per distinct slice. Sum slices once. The first 16 rows form the 39 h MVP. The four Should items need another 10 h outside the commitment.

"""+tab(rs,['Order','Work','Item','Stage','Priority','Hours','Sprint'])+"""
## Board audit

Read-only YouTrack REST query on 25 Dec 2026, Astana time, project EDU, first 50 issues, fields idReadable, summary, description, customFields(name,value(name)). All 40 issue IDs and local W prefixes matched [issue-map.csv](../../project-management/issue-map.csv). [Snapshot](B-board.csv) preserves Stage, native priority and literal requirement IDs in descriptions. EDU-8 through EDU-12 are in Review. EDU-23 and EDU-29 are in Develop. EDU-22 and EDU-26 through EDU-40 except EDU-29 are in Backlog. Stage is the live state field. W27 maps to EDU-28, W28 to EDU-27, W37 to EDU-38 and W38 to EDU-37.

All mapped issues already mention the stated IDs. The estimates, ordering and MoSCoW labels are proposed here. No live edits were made. [Edit sheet](B-edits.csv) groups the proposed additions by existing ID. Check the summary and Stage, then append or replace just the PA2 paragraph in the description. Leave native Priority, Stage, history and links unchanged. Do not import as new issues. EDU-35 coordinates TC01–TC07 and TC10 across issues. EDU-8/9/10/11/12 remain historical requirements, view, UX and verification reviews. EDU-24/39/40 depend on a separately authorised pilot.""")
edits=[]
for k in dict.fromkeys([r['Issue'] for r in rs]+['EDU-35']):
 a=[r for r in rs if r['Issue']==k]
 edits.append(dict(Issue=k,Summary=board[k]['Summary'],URL=board[k]['URL'],Append='PA2 | '+(' / '.join(f"#{r['Order']} {r['ID']} {r['Priority']} {r['Hours']}h {r['Sprint']} {r['Test']}" for r in a) or 'NFR01, NFR05 regression evidence in S5, effort included in linked slices')+' | See docs/pa2/A.md'))
check('B-edits.csv',edits)
cols=['ID','Issue','Component','Test']
check('H.csv',[{c:r[c] for c in cols} for r in rs])
save('H.md','# H. Requirement traceability\n\n'+tab(rs,['ID','Item','Component','Test'])+'\nAll rows map to existing descriptions. The component is the primary place to inspect, not a claim of implementation. D.md defines boundaries. The eleven shared test scenarios use the additional assertions in A.md. No cell is missing.')
dates=['28 Dec–3 Jan','4–10 Jan','11–17 Jan','18–24 Jan','25–31 Jan','1–7 Feb','8–14 Feb']
goals=['Accounts and clean setup','MTR demo of private scores','Publish three versioned lessons','Exercise submission and revision','Verify completion and data rights','Keyboard and layout acceptance','Final defense rehearsal and handoff']
other=['','','','','','EDU-25 report 1 h, contingency 2 h','EDU-25 evidence 2 h, rehearsal 2 h, contingency 3 h']
plan=[]
for i in range(7):
 s='S'+str(i+1);a=[r for r in rs if r['Sprint']==s];n=hours(a)
 assert n==[7,7,7,7,7,4,0][i]
 plan.append({'Sprint':s,'Dates':dates[i],'Goal':goals[i],'Work and hours':', '.join(r['Issue']+' '+r['ID']+' '+r['Hours']+'h' for r in a) or 'EDU-25 only','Must h':n,'Other allocation':other[i] or 'All hours committed','Capacity h':7})
check('G.csv',plan)
save('G.md',"""# G. Remaining effort and course milestones

Ayan Abilbek, individual project, 7 h/week. Sketch 6 allocated 1 h design, 2.5 h implementation, 1.5 h tests, 1 h writing and 1 h planning. In the integration weeks I will move time between activities within that ceiling. Each feature estimate includes design, coding, a focused check and a short issue note. PA2 §1.4 describes a separate 13 h assignment workload.

The SE-2401 calendar lists Capstone classes from 28 Dec 2026 through 12 Feb 2027. I use seven Monday–Sunday work weeks, with final evidence targeted for Friday 12 Feb. MTR readiness by 10 Jan and final defense readiness by 12 Feb are planning targets. The [Capstone SE2 syllabus for 2026–27](https://lms.astanait.edu.kz/mod/resource/view.php?id=106871) places the MTR in course week 5 (S2) and the ETR in week 10 (S7). Bring the working demo to the scheduled class in each review week, even if it occurs before the end-of-week target. At ETR, record feedback and rehearse the final defense. The syllabus distinguishes the subsequent final examination from ETR and requires the final project package at least three days before the scheduled exam. The exact review slots and exam date remain unconfirmed. Move assembly earlier if the exam cutoff precedes the target. The broad Midterm and Endterm LMS entries both show 30 March and do not establish the oral review dates.

"""+tab(plan,list(plan[0]))+"""
The Must estimate is 39 h against 7 × 7 = 49 h. I reserve 5 h for writing, evidence and rehearsal and 5 h for variance. The other 10 h of Should work would use both reserves, so FR11, FR12, NFR04 and NFR08 stay outside the MVP. No reduction of the original Must set. This plan assumes reuse of the existing domain code, interface flow and PA2 store, a single local deployment and short example lessons. FR04 takes 1 h because its ordering rules already have tests. FR06 needs 4 h for editing, validation, failure and submission. These are optimistic estimates, not recorded work.

At MTR show a teacher login and private repeat save or report which check failed. At S5 review the complete synthetic task and feedback path. At the final defense show the build, test log and unresolved defects. A pilot needs separate time and consent. Review hours each Friday. If a lost week reduces capacity to 42 h, the 39 h plus 5 h preparation no longer fit. Seek approval to defer the 3 h FR09 editor, seed fixed versions, and update I.B, A, B and H before accepting that cut.""")
print('20 IDs, 15 Sketch links, 40 issues, 11 scenarios, 39 Must hours, 49 gross hours')

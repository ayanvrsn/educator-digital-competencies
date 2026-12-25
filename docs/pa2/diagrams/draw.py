from html import escape
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent)
def start(w,h,title):
 global out
 out=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><defs><marker id="a" orient="auto" markerWidth="8" markerHeight="8" refX="7" refY="3"><path d="M0,0L7,3L0,6Z"/></marker></defs><rect width="100%" height="100%" fill="white"/>']
 txt(w/2,33,title,26,1)
def txt(x,y,t,s=21,b=0):
 out.append(f'<text x="{x}" y="{y}" font-family="Arial,sans-serif" font-weight="{700 if b else 400}" font-size="{s}" text-anchor="middle">{escape(t)}</text>')
def box(x,y,w,lines,s=22,h=32):
 ht=h*len(lines)+18
 out.append(f'<rect x="{x-w/2}" y="{y}" width="{w}" height="{ht}" fill="white" stroke="black" stroke-width="2"/>')
 for j,t in enumerate(lines):txt(x,y+11+h*(j+.68),t,s,j==0)
def arrow(x,y,X,Y,label,dy=-8,dash=False,s=21):
 out.append(f'<path d="M{x} {y}L{X} {Y}" fill="none" stroke="black" stroke-width="2" marker-end="url(#a)" stroke-dasharray="{"6 4" if dash else "none"}"/>')
 if label:txt((x+X)/2,(y+Y)/2+dy,label,s)
def end(n):Path(n+'.svg').write_text('\n'.join(out+['</svg>']))
start(1040,390,'C4 context / Educator application')
box(135,75,240,['Teacher','Person']);box(135,242,240,['Administrator','Person'])
box(846,127,350,['Educator application','Software system','Private learning records','and task feedback'])
arrow(255,117,670,167,'Answers and practical work',-28)
arrow(255,280,670,235,'Publish lessons and review tasks',44)
txt(520,366,'Arrows show user actions. No outside runtime service is required.')
end('context')
start(820,376,'C4 containers / Target and local test')
box(150,68,278,['WebUI','React in browser','PoC uses demo.html'],22)
box(655,68,302,['Server','Next.js / TypeScript','PoC uses http.mjs'],22)
arrow(289,120,503,120,'HTTPS / JSON')
arrow(503,150,289,150,'Scores or error',27,True)
box(150,231,278,['PostgreSQL','Attempts and events'],22)
arrow(655,182,655,273,'')
arrow(655,273,290,273,'SQL transaction',-12,False,23)
txt(410,354,'Highest risk: Server save and retry. Local test uses loopback HTTP.',22,1)
end('container')
start(820,668,'UML sequence / Diagnostic save and retry')
for x,l in [(80,'Teacher'),(265,'WebUI'),(476,'Server'),(722,'PostgreSQL')]:
 box(x,53,150 if x<600 else 182,[l],22)
 out.append(f'<path d="M{x} 103V616" stroke="black" stroke-dasharray="6 5"/>')
for i,(x,X,label) in enumerate([(80,265,'Enter token'),(265,476,'GET form + token'),(476,265,'9 items + 3 ratings'),(80,265,'Answer, save'),(265,476,'POST + token + key'),(476,722,'BEGIN, insert both'),(722,476,'Event fails'),(476,722,'ROLLBACK'),(476,265,'503, keep draft'),(80,265,'Retry'),(265,476,'Same POST and key'),(476,722,'Insert both, COMMIT'),(722,476,'Attempt ID'),(476,265,'201, ID and rule'),(265,80,'Show module')]):
 y=139+33*i;arrow(x,y,X,y,label,-6,i in [2,6,8,12,13,14],19)
txt(410,650,'Dashed lines return data. A repeat after commit returns 200 and the same ID.',20)
end('sequence')
start(1190,674,'UML data model / Learning records')
for x,y,n,f in [(170,80,'assessment_event','attempt_id PK, FK'),(595,80,'assessment_attempt','attempt_id PK, teacher_id'),(1020,80,'QuestionVersion','content_version PK'),(170,280,'Consent','teacher_id FK, status'),(595,280,'Account','id PK, role'),(1020,280,'Progress','teacher_id, module_id'),(170,480,'Review','submission_id FK, marks'),(595,480,'Submission','owner_id FK, version_id'),(1020,480,'ModuleVersion','version_id PK, rubric')]:
 box(x,y,268,[n,f],19)
for x,X,y,l in [(304,461,120,'1 logs 1'),(729,886,120,'* uses 1'),(304,461,320,'* binds 1'),(729,886,320,'1 tracks *'),(304,461,520,'* rates 1'),(729,886,520,'* uses 1')]:arrow(x,y,X,y,l,-12)
for y,Y,label in [(280,162,'1 owns *'),(362,480,'1 submits *')]:
 arrow(595,y,595,Y,'');txt(680,(y+Y)/2,label)
txt(595,612,'* means zero or more. Each attempt has a unique (teacher_id, request_key) and records its scoring version.')
txt(595,645,'Only the two assessment tables exist in the PoC. Version and account links belong to the target design.')
end('data')

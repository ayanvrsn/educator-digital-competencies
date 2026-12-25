import {test} from 'node:test';
import assert from 'node:assert/strict';
import {admin,attemptOne,answers,launch,teacherB} from './helpers.mjs';

function fake(overrides={}) {
  return {
    ...{
      async saveAttempt(_id,_key,s){return {kind:'created',attempt:{id:attemptOne,scores:s.scores,confidence:s.confidence,contentVersion:s.contentVersion,scoringVersion:s.scoringVersion}};},
      async getAttempt(id,_attempt){return id==='teacher-a'?{id:attemptOne}:null;}
    },...overrides
  };
}

test('TC01 / HTTP: anonymous and admin sessions are excluded from the teacher endpoint',async t=>{
  const h=await launch(fake());t.after(h.close);
  assert.equal((await h.request('/questionnaire',{token:''})).status,401);
  assert.equal((await h.request('/questionnaire',{token:admin})).status,403);
  assert.equal((await h.request('/questionnaire')).status,200);
});

test('TC02 / HTTP: missing answers are rejected before the storage interface',async t=>{
  let calls=0;
  const h=await launch(fake({async saveAttempt(){calls++;}}));t.after(h.close);
  const body=answers();body.answers.pop();
  const reply=await h.request('/attempts',{key:'invalid-set',body});
  assert.equal(reply.status,422);
  assert.equal(calls,0);
  assert.ok((await reply.json()).fields.length>0);
});

test('TC02 / HTTP: validated metadata and identity come from scoring and the session',async t=>{
  let captured;
  const base=fake();
  const h=await launch(fake({async saveAttempt(...a){captured=a;return base.saveAttempt(...a);}}));t.after(h.close);
  const input={...answers(),teacherId:'teacher-b',scores:{M1:3,M2:3,M3:3}};
  const reply=await h.request('/attempts',{key:'original-req',body:input});
  assert.equal(reply.status,201);
  assert.equal(captured[0],'teacher-a');
  const result=await reply.json();
  assert.deepEqual(result.scores,{M1:1,M2:1,M3:1});
  assert.equal(result.recommendation.moduleId,'M1');
});

test('TC01 / HTTP: foreign and unknown records share the same response',async t=>{
  const h=await launch(fake());t.after(h.close);
  assert.equal((await h.request('/attempts/'+attemptOne)).status,200);
  const foreign=await h.request('/attempts/'+attemptOne,{token:teacherB});
  const absent=await h.request('/attempts/not-a-real-id',{token:teacherB});
  assert.equal(foreign.status,404);
  assert.deepEqual(await foreign.json(),await absent.json());
});

test('TC10 / HTTP: storage error is not reported as a success',async t=>{
  const h=await launch(fake({async saveAttempt(){throw new Error('detail not for the client');}}));t.after(h.close);
  const r=await h.request('/attempts',{key:'simulated-error',body:answers()});
  assert.equal(r.status,503);
  assert.equal((await r.json()).error.includes('detail not for the client'),false);
});

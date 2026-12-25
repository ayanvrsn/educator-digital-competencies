import {once} from 'node:events';
import {getQuestionnaire} from '../domain/assessment.ts';
import {makeServer} from '../http.mjs';

export const teacherA = 'unit-or-integration-teacher-a';
export const teacherB = 'unit-or-integration-teacher-b';
export const admin = 'unit-or-integration-admin';
export const attemptOne = '67943763-75e4-456a-80fd-646637b1d502';

export function answers() {
  const q = getQuestionnaire();
  return {contentVersion:q.contentVersion,answers:q.questions.map(x=>({questionId:x.id,optionIndex:0})),confidence:{M1:1,M2:2,M3:3}};
}

export async function launch(store) {
  const sessions = new Map([[teacherA,{id:'teacher-a',role:'teacher'}],[teacherB,{id:'teacher-b',role:'teacher'}],[admin,{id:'admin-a',role:'admin'}]]);
  const server = makeServer({store,sessions});
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  const url = 'http://127.0.0.1:'+server.address().port;
  function request(path,{token=teacherA,key,body,headers={}}={}) {
    return fetch(url+path,{
      method:body===undefined?'GET':'POST',
      headers:{...(token?{Authorization:'Bearer '+token}:{}),...(key?{'Idempotency-Key':key}:{}),...(body===undefined?{}:{'Content-Type':'application/json'}),...headers},
      ...(body===undefined?{}:{body:JSON.stringify(body)})
    });
  }
  return {url,request,close:()=>new Promise(resolve=>server.close(resolve))};
}

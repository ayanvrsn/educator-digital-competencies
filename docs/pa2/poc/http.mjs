// Server: session checks and assessment routes.
import {createServer} from 'node:http';
import {getQuestionnaire,scoreAssessment,AssessmentValidationError} from './domain/assessment.ts';
import {recommendModule} from './domain/recommendations.ts';
import {readFileSync} from 'node:fs';

const ui = readFileSync(new URL('./demo.html', import.meta.url));
const keyPattern = /^[A-Za-z0-9_-]{8,80}$/;
const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function respond(res, status, value) {
  const json = JSON.stringify(value);
  res.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  res.end(json);
}

async function readJson(req) {
  let bytes = 0, oversized = false;
  const chunks = [];
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes > 16384) oversized = true;
    if (!oversized) chunks.push(chunk);
  }
  if (oversized) return null;
  try { return JSON.parse(Buffer.concat(chunks).toString()); } catch { return null; }
}

export function makeServer({store,sessions}) {
  return createServer(async (req,res)=>{
    const path = new URL(req.url, 'http://127.0.0.1').pathname;
    if (req.method === 'GET' && path === '/') {
      res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      return res.end(ui);
    }
    const header = req.headers.authorization;
    const actor = typeof header === 'string' && header.startsWith('Bearer ') ? sessions.get(header.slice(7)) : null;
    if (!actor) return respond(res,401,{error:'Sign in with a synthetic demo session.'});
    if (actor.role !== 'teacher') return respond(res,403,{error:'Only a teacher can use this assessment endpoint.'});
    if (req.method === 'GET' && path === '/questionnaire') return respond(res,200,getQuestionnaire());
    try {
      if (req.method === 'POST' && path === '/attempts') {
        const key = req.headers['idempotency-key'];
        if (typeof key !== 'string' || !keyPattern.test(key)) return respond(res,400,{error:'Provide one valid Idempotency-Key.'});
        if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') return respond(res,415,{error:'Expected application/json.'});
        const body = await readJson(req);
        if (body === null) return respond(res,400,{error:'Invalid JSON or body exceeds 16 KiB.'});
        const scored = scoreAssessment(body);
        const result = await store.saveAttempt(actor.id,key,scored);
        if (result.kind === 'conflict') return respond(res,409,{error:'That key already belongs to a different submission.'});
        return respond(res,result.kind === 'created' ? 201 : 200,{
          ...result.attempt,
          recommendation: recommendModule(result.attempt.scores)
        });
      }
      if (req.method === 'GET' && path.startsWith('/attempts/')) {
        const id = path.slice('/attempts/'.length);
        if (idPattern.test(id)) {
          const attempt = await store.getAttempt(actor.id,id);
          if (attempt) return respond(res,200,attempt);
        }
      }
      return respond(res,404,{error:'Not found.'});
    } catch (err) {
      if (err instanceof AssessmentValidationError) return respond(res,422,{error:err.message,fields:err.errors});
      return respond(res,503,{error:'Save or read temporarily unavailable. Retry the same unchanged request.'});
    }
  });
}

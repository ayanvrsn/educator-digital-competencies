import {before,after,test} from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import pg from 'pg';
import {makePostgresStore} from '../store.mjs';
import {admin,answers,launch,teacherB} from './helpers.mjs';

const cs=process.env.PA2_DATABASE_URL;
if(!cs) throw new Error('Use a disposable local pa2_demo PostgreSQL database. See README.');
const url=new URL(cs);
if(url.search||url.hash||!['127.0.0.1','localhost','[::1]'].includes(url.hostname)||url.pathname!=='/pa2_demo'){
  throw new Error('Do not run test setup against any other database.');
}
// The schema name is generated locally with a fixed prefix and hex-only suffix.
const schema='pa2_test_'+randomBytes(8).toString('hex');
let owner,pool,api,created=false;

before(async()=>{
  owner=new pg.Pool({connectionString:cs,connectionTimeoutMillis:3000,max:2});
  await owner.query('CREATE SCHEMA '+schema);
  created=true;
  pool=new pg.Pool({connectionString:cs,connectionTimeoutMillis:3000,max:5,options:'-c search_path='+schema});
  await pool.query(await readFile(new URL('../schema.sql',import.meta.url),'utf8'));
  api=await launch(makePostgresStore(pool));
});

after(async()=>{
  try {
    if(api)await api.close();
    if(pool)await pool.end();
    if(created)await owner.query('DROP SCHEMA '+schema+' CASCADE');
  } finally { if(owner)await owner.end(); }
});

import {chromium} from 'playwright-core';
import {teacherA} from './helpers.mjs';

test('TC02+TC10 | browser keeps draft and request key after database failure',async t=>{
 const browser=await chromium.launch(process.env.PA2_CHROMIUM ?
   {executablePath:process.env.PA2_CHROMIUM} : {channel:'chrome'});
 t.after(()=>browser.close());
 const page=await browser.newPage({viewport:{width:360,height:800}});
 page.setDefaultTimeout(8000);
 console.log('PostgreSQL', (await pool.query('SHOW server_version')).rows[0].server_version, 'Chrome',browser.version());
 const keys=[];
 page.on('request',req=>{if(req.method()==='POST') keys.push(req.headers()['idempotency-key']);});
 await page.goto(api.url);
 await page.locator('#token').fill(teacherA);
 await page.locator('#load').click();
 await page.waitForFunction(()=>document.querySelectorAll('select').length===12);
 const fields=page.locator('select');
 const draft=()=>fields.evaluateAll(nodes=>nodes.map(el=>el.value));
 for(const field of await fields.all())await field.selectOption({index:1});
 const expected=await draft();
 assert.equal(expected.length,12);
 assert.ok(expected.every(v=>v!==''));
 async function submit(code,label){
   const response=page.waitForResponse(r=>r.url()===api.url+'/attempts');
   await page.getByRole('button',{name:'Save / retry unchanged'}).click();
   assert.equal((await response).status(),code);
   await page.waitForFunction(prefix=>document.querySelector('#status').textContent.startsWith(prefix),label);
   assert.deepEqual(await draft(),expected);
 }
 async function counts(n){
   for(const table of ['assessment_attempt','assessment_event'])
     assert.equal((await pool.query('select count(*)::int as n from '+table)).rows[0].n,n);
 }
 await pool.query("ALTER TABLE assessment_event ADD CONSTRAINT test_failure CHECK(event_type <> 'attempt_recorded')");
 await submit(503,'Not saved:');
 await counts(0);
 console.log('503 | 12 visible selections retained | 0 attempts, 0 events');
 await pool.query('ALTER TABLE assessment_event DROP CONSTRAINT test_failure');
 await submit(201,'Saved');
 await submit(200,'Existing save confirmed');
 assert.ok(keys[0] && keys.length===3 && new Set(keys).size===1);
 await counts(1);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);
 console.log('201 then 200 | one key across 3 POSTs | 1 attempt, 1 event | 360 CSS px, no page overflow');
});

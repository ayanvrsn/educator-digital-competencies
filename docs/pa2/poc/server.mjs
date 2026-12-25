// Server: loopback entry for the assessment experiment.
import pg from 'pg';
import {randomBytes} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {makeServer} from './http.mjs';
import {makePostgresStore} from './store.mjs';

const connectionString = process.env.PA2_DATABASE_URL;
if (!connectionString) throw new Error('Set PA2_DATABASE_URL for an empty local synthetic-only PostgreSQL database.');
const url = new URL(connectionString);
if (url.search||url.hash||!['127.0.0.1','localhost','[::1]'].includes(url.hostname) || url.pathname !== '/pa2_demo') {
  throw new Error('Only a local disposable pa2_demo database is accepted.');
}
const pool = new pg.Pool({connectionString, connectionTimeoutMillis:3000, max:5});
try {
  await pool.query(await readFile(new URL('./schema.sql', import.meta.url),'utf8'));
} catch (err) {
  await pool.end();
  throw err;
}
const list = [['teacher-a','teacher'],['teacher-b','teacher'],['admin-a','admin']];
const sessions = new Map(list.map(([id,role])=>[randomBytes(24).toString('hex'),{id,role}]));
const port = Number(process.env.PA2_PORT ?? 4326);
const server = makeServer({store:makePostgresStore(pool),sessions});
server.listen(port,'127.0.0.1',()=>{
  console.log('Synthetic demo only:', 'http://127.0.0.1:'+server.address().port);
  for (const [token, actor] of sessions.entries()) console.log(actor.id + ': ' + token);
});
for (const signal of ['SIGINT','SIGTERM']) process.once(signal,()=>server.close(()=>pool.end()));

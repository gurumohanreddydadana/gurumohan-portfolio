import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {onRequestPost as lead} from '../functions/api/leads.js';
import {onRequest as admin} from '../functions/api/admin/leads.js';
import {onRequestPost as views} from '../functions/api/views.js';
const sql=new DatabaseSync(':memory:');
sql.exec("CREATE TABLE leads(id TEXT PRIMARY KEY,kind,name,email,company,details,preferred_time,timezone,status DEFAULT 'pending',created_at DEFAULT CURRENT_TIMESTAMP)");
const DB={prepare(query){
 const stmt=sql.prepare(query);
 let values=[];
 return {bind(...v){values=v;return this},run(){return {meta:stmt.run(...values)}},all(){return {results:stmt.all(...values)}},first(){return stmt.get(...values)}};
},batch(items){sql.exec('BEGIN');try{items.forEach(i=>i.run());sql.exec('COMMIT')}catch(e){sql.exec('ROLLBACK');throw e}}};
const origin='https://test.invalid',env={DB,TURNSTILE_SECRET:'stub',ADMIN_TOKEN:'test'};
let pass=true;
globalThis.fetch=async url=>{assert.equal(url,'https://challenges.cloudflare.com/turnstile/v0/siteverify');return Response.json({success:pass,hostname:'test.invalid'})};
const req=(fn,data,query='',headers={})=>fn({request:new Request(origin+'/'+query,{method:data?'POST':'GET',headers:{origin,authorization:'Bearer test',...headers},body:data?JSON.stringify(data):undefined}),env});
const project={name:'Synthetic',kind:'freelance',email:'demo@example.org',details:'Azure deployment and CI/CD. Private string 0123456789',service:'cloud',urgency:'week',budget:'medium',delivery:'June',consent:true};
let n=0;
async function test(p,status){const r=await p;assert.equal(r.status,status);n++;return r.headers.has('content-type')?r.json():null}
await test(req(lead,project),503);
assert.equal(sql.prepare('select count(*) n from leads').get().n,0);
for(let i=0;i<2;i++)sql.exec(readFileSync('sql/phase3.sql','utf8'));
sql.exec("CREATE TRIGGER fail_insert BEFORE INSERT ON project_requests BEGIN SELECT RAISE(ABORT,'mock'); END;");
await test(req(lead,project),503);
assert.equal(sql.prepare('select count(*) n from leads').get().n,0);
sql.exec('DROP TRIGGER fail_insert');
for(const patch of [{service:'bad'},{budget:'unknown'},{delivery:' '},{delivery:'a\nb'},{urgency:42},{consent:false}])await test(req(lead,{...project,...patch}),400);
await test(req(lead,project,'',{origin:'https://example.org'}),403);
pass=false;await test(req(lead,project),403);pass=true;
const {id}=await test(req(lead,project),201);
await test(req(lead,{...project,kind:'recruiter'}),201);
await test(req(lead,{...project,kind:'interview'}),400);
await test(req(lead,{...project,kind:'interview',timezone:'UTC',preferred_time:new Date(Date.now()+86400000).toISOString()}),201);
await test(req(admin,null,'',{authorization:'Bearer wrong'}),401);
const rows=await test(req(admin),200);
assert.equal(rows.length,3);assert.equal(rows.filter(r=>r.service).length,1);
sql.exec('CREATE TABLE lead_scores(lead_id,score)');
sql.prepare('insert into lead_scores values (?,?)').run(id,92);
assert.equal((await test(req(admin),200)).find(r=>r.id===id).ai_score,92);
const quote={action:'quote',id,revision:0,hours:20,rate:35,currency:'USD',delivery:'Two weeks'};
for(const patch of [{rate:0},{hours:2001},{revision:-1},{currency:'GBP'},{delivery:''}])await test(req(admin,{...quote,...patch}),400);
assert.deepEqual(await test(req(admin,quote),200),{total:700,revision:1});
await test(req(admin,quote),409);
assert.deepEqual(await test(req(admin,{...quote,revision:1,rate:2000,currency:'INR'}),200),{total:40000,revision:2});
await test(req(admin,{id,status:'closed'}),200);
await test(req(admin,{...quote,revision:2}),409);
await test(req(admin,null,'?score='+id),503);
let prompt;
env.AI={run:async (model,opts)=>{prompt=opts.messages[1].content;return {response:'Example'}}};
await test(req(admin,null,'?score='+id),200);
assert.deepEqual(JSON.parse(prompt),{kind:'freelance',service:'cloud',urgency:'week',topics:['azure','ci/cd']});
const event={'X-Page':'home','X-Source':'claude','X-Event':'project'};
await test(req(views,{},'',event),204);
await test(req(views,{},'',{...event,'X-Page':'blog'}),400);
assert.equal((await test(req(admin,null,'?views=1'),200))[0].page,'home:claude:project');
// A request without a bearer token must fail before touching storage.
const unauth = await admin({request:new Request(origin),env:{ADMIN_TOKEN:'stub'}});
assert.equal(unauth.status,401);
assert.equal(unauth.headers.get('cache-control'),'no-store');

const {onRequestPost:chat}=await import('../functions/api/chat.js');
const ask=(language,role='user')=>new Request(origin+'/api/chat',{
 method:'POST',headers:{origin},
 body:JSON.stringify({language,messages:[{role,content:'Android CI/CD help'}]})
});
for(const [code,language] of Object.entries({en:'English',hi:'Hindi',te:'Telugu'})){
 const AI={run:async (_,opts)=>{
  assert.ok(opts.messages[0].content.includes('Reply in '+language));
  assert.equal(opts.messages.at(-1).content,'Android CI/CD help');
  return {response:'Synthetic reply'};
 }};
 assert.deepEqual(await test(chat({request:ask(code),env:{AI}}),200),{answer:'Synthetic reply'});
}
await test(chat({request:ask('en'),env:{}}),503);
await test(chat({request:ask('en','system'),env:{AI:{}}}),400);
const demo={...project,details:'[Demo request] Pipeline walkthrough',delivery:'Demo request · Friday 2pm IST',urgency:'flexible',budget:'discuss'};
const created=await test(req(lead,demo),201);
const savedDemo=(await test(req(admin),200)).find(r=>r.id===created.id);
assert.equal(savedDemo.details,demo.details);
assert.equal(savedDemo.delivery,demo.delivery);
assert.equal(savedDemo.kind,'freelance');
assert.equal(savedDemo.status,'pending');
assert.equal(savedDemo.preferred_time,null);
console.log(n,'API scenarios passed');

const {onRequest:routeLab}=await import('../functions/_middleware.js');
const simulate=(path,method='GET',host='dental.grdlabs.in')=>routeLab({
 request:new Request('https://'+host+path,{method}),
 next:()=>new Response('portfolio'),
 env:{ASSETS:{fetch:async url=>new Response(new URL(url).pathname)}}
});
for(const file of ['/','/dental.css','/dental.js']){
 const asset=await simulate(file);
 assert.equal(await asset.text(), file==='/'?'/dental':file);
 assert.match(asset.headers.get('Content-Security-Policy'),/default-src 'none'/);
}
for(const path of ['/admin','/admin.html','/api/leads','/api/admin/leads','/api/chat']){
 assert.equal((await simulate(path)).status,404);
 assert.equal(await (await simulate(path,'GET','grdlabs.in')).text(),'portfolio');
}
assert.equal((await simulate('/','POST')).status,405);
console.log('Dental route checks passed');

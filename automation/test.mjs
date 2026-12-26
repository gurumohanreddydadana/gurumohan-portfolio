import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {DatabaseSync} from 'node:sqlite';
import {onRequestPost as match} from '../functions/api/match.js';
import {onRequestPost as estimate} from '../functions/api/estimate.js';
import {onRequestPost as views} from '../functions/api/views.js';
import {onRequestGet as sync} from '../functions/api/sync.js';
import {onRequest as admin} from '../functions/api/admin/leads.js';
const origin='https://example.org';
const post=data=>new Request(origin,{method:'POST',body:JSON.stringify(data),headers:{origin,'Sec-Fetch-Site':'same-origin','X-Page':'home'}});
const db=new DatabaseSync(':memory:');
db.exec('CREATE TABLE leads(id,created_at,kind,name,email,company,details,status,preferred_time,timezone)');
const env={ADMIN_TOKEN:'test',LEAD_SYNC_KEY:'x'.repeat(64),DB:{prepare(sql){
 const s=db.prepare(sql);return {run:()=>s.run(),all:()=>({results:s.all()}),bind:(...a)=>({run:()=>s.run(...a),all:()=>({results:s.all(...a)})})};
}}};
assert.equal((await (await match({request:post({jd:'Need Terraform and CyberArk'}),env})).json()).score,50);
const request=post({scope:'Set up Terraform and Jenkins'});
assert.equal((await estimate({request:request.clone(),env})).status,503);
env.AI={run:()=>({response:'{"hours":23,"assumptions":"Single cluster"}'})};
assert.equal((await (await estimate({request,env})).json()).hours,23);
for(let i=0;i<2;i++)assert.equal((await views({request:post({}),env})).status,204);
const get=key=>new Request(origin+'?views=1',{headers:{Authorization:'Bearer '+key}});
assert.equal((await admin({request:get(env.LEAD_SYNC_KEY),env})).status,401);
assert.equal((await (await admin({request:get('test'),env})).json())[0].hits,2);
assert.equal((await sync({request:get('test'),env})).status,401);
assert.equal((await sync({request:get(env.LEAD_SYNC_KEY),env})).status,200);
const values=[[]],emails=[],events=[],reminders=[];
const sheet={getDataRange:()=>({getValues:()=>values}),getLastRow:()=>values.length,getRange(i,j){
 return {setNumberFormat(){return this},setValue(v){values[i-1][j-1]=v},setValues([a]){values[i-1]??=[];a.forEach((v,k)=>values[i-1][j-1+k]=v)}}
}};
const leads=[{id:'a',kind:'interview',preferred_time:new Date(Date.now()+172800000),status:'confirmed',details:'=bad'}];
const ctx={LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},SpreadsheetApp:{openById:()=>({getSheets:()=>[sheet]}),flush(){}},PropertiesService:{getScriptProperties:()=>({getProperty:()=>''})},CalendarApp:{getDefaultCalendar:()=>({getEvents:()=>events,createEvent(title){const e={getTitle:()=>title,getId:()=>title,removeAllReminders(){return this},addEmailReminder(n){reminders.push(n);return this},addPopupReminder(n){reminders.push(n)}};events.push(e);return e}})},MailApp:{sendEmail:(...a)=>emails.push(a)},leads};
runInNewContext(readFileSync(new URL('./Leads.gs',import.meta.url),'utf8')+'\npull=()=>leads;syncLeads();syncLeads()',ctx);
assert.equal(emails.length,1);assert.equal(events.length,1);assert.deepEqual(reminders,[1440,30]);assert.equal(values[1][6],"'=bad");
leads.push({...leads[0],id:'b'});ctx.syncLeads();assert.equal(values[2][12],'Conflict');assert.equal(events.length,1);
console.log('Passed API, SQLite and mock Google sync tests');

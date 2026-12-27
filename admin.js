const $=id=>document.getElementById(id);let token='';async function api(body){const r=await fetch('/api/admin/leads',{method:body?'POST':'GET',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,cache:'no-store'});if(!r.ok && (r.status===401 || r.status===503)){
 const data=await r.json().catch(()=>({}));
 if(data.error==='admin_config'||r.status===401){
 token='';clearData();
 const reasons={
   admin_config:'Check the production ADMIN_TOKEN for a missing value or surrounding spaces, then redeploy.',
   missing_authorization:'The API received no Authorization header. Check redirects and Cloudflare header rules.',
   invalid_bearer_format:'Paste only the raw token, without quotes or the Bearer prefix.',
   token_mismatch:'The token reached the API but does not match this deployment. Check the production ADMIN_TOKEN and deployment date.'
 };
 throw Error(reasons[data.error] || 'Access denied (401). Check the deployed API version and Cloudflare Access settings.');
 }
}
if(!r.ok)throw Error('Request failed: '+r.status);return r.json()}
let records=[],visible=[];
function clearData(){
 records=[];visible=[];$('controls').hidden=true;$('stats').replaceChildren();$('list').replaceChildren();
 $("traffic").textContent="";
 for(const id of ['query','kind','stage'])$(id).value='';
}
async function load(){
 const active=token;
 try{
  const data=await api();
  if(!token||token!==active)return;
  records=data;$('controls').hidden=false;render();
  fetch('/api/admin/leads?views=1',{headers:{Authorization:'Bearer '+active},cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject()).then(v=>{if(token===active)showTraffic(v)}).catch(()=>{if(token===active)$('traffic').textContent='Page views unavailable'});
 }catch(e){if(!token||token===active){clearData();$('status').textContent=e.message}}
}
function priority(r){if(r.status==='closed')return -1;if(r.service)return projectScore(r).total;if(Number.isInteger(r.ai_score)&&r.ai_score>=0&&r.ai_score<=100)return r.ai_score;const d=String(r.details||'');const skills=(d.match(/\b(azure|aks|kubernetes|terraform|devops|gitops|cicd|ci\/cd|sre|aws|gcp|helm|argocd)\b/gi)||[]);return Math.min(100,20+new Set(skills.map(s=>s.toLowerCase())).size*10+(r.kind==='interview'?25:0)+(r.company?10:0)+(d.length>=150?10:0));}
function render(){
 const q=$('query').value.toLowerCase().trim();
 const rows=visible=records.filter(r=>(!$('kind').value||r.kind===$('kind').value)&&(!$('stage').value||r.status===$('stage').value)&&[r.name,r.email,r.company,r.details,r.service,r.delivery].join(' ').toLowerCase().includes(q)).sort((a,b)=>priority(b)-priority(a));
 $('list').replaceChildren();$('stats').replaceChildren();
 $('status').textContent=rows.length+' shown · '+records.length+' recent enquiries (latest 500)';
 for(const k of ['recruiter','freelance','interview','pending','confirmed','closed']){
  const n=rows.filter(r=>r.kind===k||r.status===k).length;
  const card=document.createElement('article'),num=document.createElement('strong'),bar=document.createElement('progress');
  num.textContent=n;bar.max=rows.length||1;bar.value=n;bar.setAttribute('aria-label',k);
  card.append(k,num,bar);$('stats').append(card);
 }
 for(const r of rows){const a=document.createElement('article');for(const [tag,value] of [['h2',r.name+' — '+r.kind],['small',r.company+' | '+r.email+' | '+r.created_at],['p',r.details],['p',r.preferred_time? r.preferred_time+' ('+r.timezone+')':''],['p','Status: '+r.status]]){const e=document.createElement(tag);e.textContent=value;a.append(e)}const s=document.createElement('select');for(const v of ['pending','confirmed','closed']){if(v==='confirmed'&&r.kind!=='interview')continue;const o=document.createElement('option');o.value=v;o.textContent=v;o.selected=v===r.status;s.append(o)}const b=document.createElement('button');b.textContent='Save status';b.onclick=async()=>{if(s.value==='confirmed'&&!confirm('Have you checked availability and agreed this time with the recruiter?'))return;try{await api({id:r.id,status:s.value});await load()}catch(e){$('status').textContent=e.message}};const p=document.createElement('p');const score=priority(r);p.textContent=score<0?'Closed':'Automatic relevance: '+score+'/100 · '+(score>=80?'High':score>=60?'Medium':'Standard')+(Number.isInteger(r.ai_score)?' (AI advisory)':' (rules-based)');const ai=document.createElement('button');ai.textContent=r.service?'Analyze project requirements':'AI assessment';const result=document.createElement('p');ai.onclick=async()=>{const active=token;ai.disabled=true;result.textContent='Assessing…';try{const response=await fetch('/api/admin/leads?score='+encodeURIComponent(r.id),{headers:{Authorization:'Bearer '+active},cache:'no-store'});if(!response.ok)throw Error('AI unavailable: '+response.status);const data=await response.json();if(token===active)result.textContent='Advisory AI: '+String(data.assessment||'No assessment returned');}catch(e){if(token===active)result.textContent=e.message;}finally{ai.disabled=false;}};if(r.service){
 const points=projectScore(r);
 p.textContent=score<0?'Closed':'Project priority '+score+'/100 · '+(score>=80?'High':score>=60?'Medium':'Standard')+' · '+points.reason;
 const info=document.createElement('p');
 info.textContent=[r.service,'Start '+r.urgency,'Budget '+budgetLabels[r.budget],'Requested delivery '+r.delivery].join(' · ');
 a.append(info);
}
a.append(p,ai,result,s,b);
if(r.service&&(r.status==='pending'||r.revision))quotePanel(a,r);$('list').append(a) }}
for(const id of ['query','kind','stage'])$(id).oninput=render;
function cell(v){
 const s=String(v??'');
 return '"'+(/^[\s]*[=+@-]/.test(s)?"'":"")+s.replaceAll('"','""')+'"';
}
$('csv').onclick=()=>{
 const keys=['id','created_at','kind','name','company','email','details','preferred_time','timezone','status','service','urgency','budget','delivery','quote_currency','quote_hours','quote_rate','quote_delivery','revision'];
 const data=[keys,...visible.map(r=>keys.map(k=>r[k]))].map(row=>row.map(cell).join(',')).join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',data],{type:'text/csv'}));a.download='grd-leads.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
$('load').onclick=()=>{const value=$('token').value.trim();
if(!value&&!token){$('status').textContent='Enter your admin token first.';return}
if(value){clearData();token=value;}
$('status').textContent='Loading…';$('token').value='';load()};$('logout').onclick=()=>{token='';$('token').value='';clearData();$('status').textContent='Signed out'};

function showTraffic(rows){
  const box=$('traffic'), table=document.createElement('table'), sources=new Map();
  const counts={home:0,resume:0,blog:0,services:0,"case-studies":0};
  for(const row of rows){
    const [page,source,event='view']=row.page.split(':');
    const group=page.startsWith('service-')?'services':page;
    if(!Object.hasOwn(counts,group))continue;
    if(event==='view')counts[group]+=row.hits;
    if(!source)continue;
    if(!sources.has(source))sources.set(source,{view:0,enquiry:0,calendar:0,project:0});
    const s=sources.get(source);
    if(Object.hasOwn(s,event))s[event]+=row.hits;
  }
  box.textContent='Last 30 UTC days · Home '+counts.home+' · Résumé '+counts.resume+' · Blog '+counts.blog+' · Services '+counts.services+' · Case studies '+counts['case-studies'];
  const add=(values,tag='td')=>{
    const tr=table.insertRow();
    for(const v of values){
      const el=document.createElement(tag);el.textContent=v;el.style.padding='8px';tr.append(el);
    }
  };
  add(['Source','Page views','Enquiries','Enquiries / view','Project requests','Projects / view','Calendar clicks'],'th');
  for(const [name,s] of [...sources].sort((a,b)=>b[1].view-a[1].view)){
    add([name,s.view,s.enquiry,s.view?(100*s.enquiry/s.view).toFixed(1)+'%':'—',s.project,s.view?(100*s.project/s.view).toFixed(2)+'%':'—',s.calendar]);
  }
  const note=document.createElement('small');
  note.textContent='Source uses a recognized campaign or referrer, carried across internal links for 30 minutes per tab. Project requests are a subset of enquiries tracked since Phase 3. Views include repeat visits. Each action counts once per page load. Calendar clicks are not confirmed bookings. Direct includes visits with no referrer.';
  const totals=[...sources.values()].reduce((a,s)=>({
    views:a.views+s.view, requests:a.requests+s.enquiry, projects:a.projects+s.project
  }),{views:0,requests:0,projects:0});
  const summary=document.createElement('p');
  const share=totals.requests?(100*totals.projects/totals.requests).toFixed(1)+'%':'—';
  summary.textContent='Tracked enquiries: '+totals.requests+' · Project requests: '+totals.projects+
    ' · Project share of enquiries: '+share+' · Attributed page views: '+totals.views;
  box.append(summary,table,note);
}

const budgetLabels={small:'under $500',medium:'$500–1,999',large:'$2,000–4,999',enterprise:'$5,000+',discuss:'to discuss'};
function projectScore(r){
 const points={
  service:r.service==='other'?15:35,
  start:({week:20,month:14,flexible:6})[r.urgency]??0,
  budget:({discuss:4,small:8,medium:12,large:16,enterprise:20})[r.budget]??0,
  scope:r.details.trim().length>=120?15:5,
  relevance:Number.isInteger(r.ai_score)?Math.min(10,Math.max(0,Math.round(r.ai_score/10))):5
 };
 return {total:Object.values(points).reduce((n,v)=>n+v,0),
   reason:Object.entries(points).map(([k,v])=>k+' +'+v).join(' · ')};
}
function quotePanel(card,r){
 const box=document.createElement('form');
 box.className='quote';
 // Fixed markup only. Insert all enquiry data using textContent or value.
 box.innerHTML=`<strong>Draft quotation</strong>
 <label>Hours<input name="hours" type="number" min="1" max="2000" required></label>
 <label>Currency<select name="currency"><option>USD</option><option>INR</option></select></label>
 <label>Hourly rate (whole units)<input name="rate" type="number" min="1" max="1000000" required></label>
 <label>Proposed delivery<input name="delivery" maxlength="180" required></label>
 <output aria-live="polite"></output>
 <button type="submit">Save draft</button><button type="button">Download saved draft</button>
 <small role="status"></small>`;
 const [save,download]=box.querySelectorAll('button');
 const fields=box.elements,output=box.querySelector('output'),status=box.querySelector('small');
 fields.hours.value=r.quote_hours??'';
 fields.rate.value=r.quote_rate??'';
 fields.currency.value=r.quote_currency||'USD';
 fields.delivery.value=r.quote_delivery||'';
 let saving=false;
 const payload=()=>({action:'quote',id:r.id,revision:r.revision,hours:Number(fields.hours.value),
  rate:Number(fields.rate.value),currency:fields.currency.value,delivery:fields.delivery.value.trim()});
 function update(){
  const x=payload(),valid=box.checkValidity()&&x.delivery;
  const saved=r.revision>0 && x.hours===r.quote_hours && x.rate===r.quote_rate &&
    x.currency===r.quote_currency && x.delivery===r.quote_delivery;
  download.disabled=!saved;
  save.disabled=saving||!!saved||r.status!=='pending'||!valid;
  output.textContent=valid?['GRD Labs · Draft for review',r.id+' · '+r.service,
   'Requested scope: '+r.details,'Proposed delivery: '+x.delivery,
   x.hours+' hours × '+x.currency+' '+x.rate+' = '+x.currency+' '+(x.rate*x.hours).toLocaleString('en-IN'),
   'Subject to scope and availability confirmation. No external fees included.'].join('\n'):'Enter hours, rate and proposed delivery to calculate a draft.';
 }
 if(r.status!=='pending')box.querySelectorAll('input,select').forEach(el=>el.disabled=true);
 box.oninput=()=>{status.textContent='';update()};
 box.onsubmit=async e=>{
  e.preventDefault();
  if(save.disabled)return;
  const x=payload(),active=token;
  saving=true;save.disabled=true;
  try{
   const saved=await api(x);
   if(!active||active!==token)return;
   Object.assign(r,{revision:saved.revision,quote_hours:x.hours,quote_rate:x.rate,quote_currency:x.currency,quote_delivery:x.delivery});
   status.textContent='Saved revision '+saved.revision+'. No message sent.';
  }catch{status.textContent='Save failed. Reload leads to check for changes.'}
  finally{saving=false;update()}
 };
 download.onclick=()=>{
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([output.textContent],{type:'text/plain'}));
  link.download='GRD-draft-'+r.id+'-v'+r.revision+'.txt';link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 };
 card.append(box);update();
}

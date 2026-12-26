const $=id=>document.getElementById(id);let token='';async function api(body){const r=await fetch('/api/admin/leads',{method:body?'POST':'GET',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,cache:'no-store'});if(!r.ok && (r.status===401 || r.status===503)){
 const data=await r.json().catch(()=>({}));
 if(data.error==='admin_config'||r.status===401){
 token='';$('list').replaceChildren();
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
async function load(){try{const active=token;const rows=await api();if(!token||token!==active)return;$('list').replaceChildren();const summary=document.createElement('article');summary.textContent=['recruiter','freelance','interview','confirmed','closed'].map(k=>k+': '+rows.filter(r=>r.kind===k||r.status===k).length).join(' | ');$('list').append(summary);$('status').textContent=rows.length+' recent enquiries';for(const r of rows){const a=document.createElement('article');for(const [tag,value] of [['h2',r.name+' — '+r.kind],['small',r.company+' | '+r.email+' | '+r.created_at],['p',r.details],['p',r.preferred_time? r.preferred_time+' ('+r.timezone+')':''],['p','Status: '+r.status],['p','Review priority: '+(r.status==='closed'?'Closed':r.kind==='interview'?'High':r.details.length>=200&&r.company?'High':'Standard')]]){const e=document.createElement(tag);e.textContent=value;a.append(e)}const s=document.createElement('select');for(const v of ['pending','confirmed','closed']){if(v==='confirmed'&&r.kind!=='interview')continue;const o=document.createElement('option');o.value=v;o.textContent=v;o.selected=v===r.status;s.append(o)}const b=document.createElement('button');b.textContent='Save status';b.onclick=async()=>{if(s.value==='confirmed'&&!confirm('Have you checked availability and agreed this time with the recruiter?'))return;try{await api({id:r.id,status:s.value});await load()}catch(e){$('status').textContent=e.message}};a.append(s,b);$('list').append(a)}}catch(e){$('status').textContent=e.message}}
$('load').onclick=()=>{const value=$('token').value.trim();
if(!value&&!token){$('status').textContent='Enter your admin token first.';return}
if(value)token=value;
$('status').textContent='Loading…';$('token').value='';load()};$('logout').onclick=()=>{token='';$('token').value='';$('list').replaceChildren();$('status').textContent='Signed out'};

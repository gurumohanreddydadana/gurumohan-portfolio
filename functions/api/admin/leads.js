export async function onRequest({request,env}) {
 const out=(x,status=200)=>Response.json(x,{status,headers:{'Cache-Control':'no-store'}});
 if(!env.ADMIN_TOKEN?.trim() || env.ADMIN_TOKEN.trim()!==env.ADMIN_TOKEN) return out({error:'admin_config'},503);
 const header=request.headers.get('Authorization');
 if(!header)return out({error:'missing_authorization'},401);
 const match=/^Bearer +([^\s]+)$/i.exec(header);
 if(!match)return out({error:'invalid_bearer_format'},401);
 if(match[1]!==env.ADMIN_TOKEN)return out({error:'token_mismatch'},401);
 if(request.method==='GET' && new URL(request.url).searchParams.has('views')){try{return out((await env.DB.prepare("SELECT day,page,hits FROM grd_views WHERE day >= date('now','-29 days') ORDER BY day DESC").all()).results)}catch{return out([],503)}}
 const projectFields='pr.service,pr.urgency,pr.budget,pr.delivery,pr.quote_hours,pr.quote_rate,pr.quote_currency,pr.quote_delivery,pr.revision';
 if(request.method==='GET' && new URL(request.url).searchParams.has('score')){
  if(!env.AI)return out({error:'AI unavailable'},503);
  const id=new URL(request.url).searchParams.get('score');
  try {
   const lead=await env.DB.prepare('SELECT kind,details,pr.service,pr.urgency FROM leads LEFT JOIN project_requests pr ON leads.id=pr.lead_id WHERE leads.id=?').bind(id).first();
   if(!lead)return out({error:'Not found'},404);
   // Derive a short technical brief without forwarding user text or contact fields.
   const topics=['azure','aws','gcp','kubernetes','aks','terraform','docker','helm','android','ios','gradle','xcode','signing','testflight','play store','app store','pipeline','ci/cd','migration','rollback','monitoring','incident','security','devops'].filter(t=>lead.details.toLowerCase().includes(t));
   const brief={kind:lead.kind,service:lead.service,urgency:lead.urgency,topics};
   const prompt=lead.kind==='freelance'?
    'Given these limited project tags, suggest likely deliverables, risks, acceptance checks and three discovery questions. Explicitly mark assumptions. Never set price, promise deadlines or claim to know the full scope.':
    'Summarize technical overlap with cloud, DevOps and mobile release services. Suggest questions to clarify requirements. Do not evaluate candidates or hiring suitability.';
   const result=await env.AI.run('@cf/meta/llama-3.1-8b-instruct',{messages:[{role:'system',content:prompt},{role:'user',content:JSON.stringify(brief)}],max_tokens:360});
   const assessment=result?.response??result?.choices?.[0]?.message?.content;
   if(typeof assessment!=='string'||!assessment.trim())throw Error();
   return out({advisory:true,assessment:assessment.slice(0,4000)});
  }catch{return out({error:'AI analysis unavailable'},502)}
 }
 if(request.method==='GET'){
  const query=' FROM leads LEFT JOIN project_requests pr ON leads.id=pr.lead_id ';
  const tail=' ORDER BY leads.created_at DESC LIMIT 500';
  try{
   const rows=await env.DB.prepare('SELECT leads.*,'+projectFields+',lead_scores.score AS ai_score'+query+'LEFT JOIN lead_scores ON leads.id=lead_scores.lead_id'+tail).all();
   return out(rows.results);
  }catch{
   try{return out((await env.DB.prepare('SELECT leads.*,'+projectFields+query+tail).all()).results)}
   catch{return out({error:'Project storage unavailable'},503)}
  }
 }
 if(request.method!=='POST')return out({error:'Method not allowed'},405);
 try {const raw=await request.text();if(raw.length>2048)return out({error:'Request too large'},413);const b=JSON.parse(raw);
 if(b.action==='quote'){
  const integer=(x,limit)=>Number.isInteger(x)&&x>0&&x<=limit;
  if(!integer(b.hours,2000)||!integer(b.rate,1000000)||!['INR','USD'].includes(b.currency)
    || typeof b.delivery!=='string'||!b.delivery.trim()||b.delivery.length>180||/[\r\n]/.test(b.delivery)
    || typeof b.id!=='string'||!Number.isSafeInteger(b.revision)||b.revision<0)
    return out({error:'Invalid quote'},400);
  const saved=await env.DB.prepare("UPDATE project_requests SET quote_hours=?,quote_rate=?,quote_currency=?,quote_delivery=?,revision=revision+1 WHERE lead_id=? AND revision=? AND EXISTS (SELECT 1 FROM leads WHERE id=? AND kind='freelance' AND status='pending')")
    .bind(b.hours,b.rate,b.currency,b.delivery.trim(),b.id,b.revision,b.id).run();
  if(saved.meta.changes!==1)return out({error:'Quote changed or project unavailable. Reload before editing.'},409);
  return out({revision:b.revision+1,total:b.hours*b.rate});
 }
 if(!['pending','confirmed','closed'].includes(b.status)||typeof b.id!=='string')return out({error:'Invalid update'},400);
 if(b.status==='confirmed'){const row=await env.DB.prepare('SELECT kind,preferred_time FROM leads WHERE id=?').bind(b.id).first();if(!row||row.kind!=='interview'||!Number.isFinite(Date.parse(row.preferred_time))||Date.parse(row.preferred_time)<=Date.now())return out({error:'Only future interview requests can be confirmed'},400);}
 await env.DB.prepare('UPDATE leads SET status=? WHERE id=?').bind(b.status,b.id).run();return out({ok:true});}catch{return out({error:'Update failed'},400);}
}

export async function onRequestPost({request,env,waitUntil}) {
 const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
 if(request.headers.get('origin')!==new URL(request.url).origin)return reply({error:'Invalid origin'},403);
 if(!env.DB || !env.TURNSTILE_SECRET)return reply({error:'Enquiries are not configured yet. Please contact Guru on LinkedIn.'},503);
 try {
 const raw=await request.text(); if(raw.length>12000)return reply({error:'Request too large'},413);
 const b=JSON.parse(raw); const field=(k,n)=>typeof b[k]==='string'?b[k].trim().slice(0,n):'';
 const kind=field('kind',30),name=field('name',100),email=field('email',254),company=field('company',150),details=field('details',3000),time=field('preferred_time',40),zone=field('timezone',80);
 if(!['recruiter','freelance','interview'].includes(kind)||!name||!/^\S+@\S+\.\S+$/.test(email)||!details||b.consent!==true)return reply({error:'Complete required fields and consent.'},400);
 if(kind==='interview'&&(!time||!zone||!Number.isFinite(Date.parse(time))||Date.parse(time)<=Date.now()))return reply({error:'Choose a future interview time.'},400);
 const project=kind==='freelance';
 if(project && (!['cloud','devops','mobile','stores','kubernetes','terraform','other'].includes(b.service)
    || !['week','month','flexible'].includes(b.urgency)
    || !['small','medium','large','enterprise','discuss'].includes(b.budget)
    || !field('delivery',180) || b.delivery.length>180 || /[\r\n]/.test(b.delivery)))
   return reply({error:'Choose service, start window, budget and delivery expectations.'},400);
 const verify=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret:env.TURNSTILE_SECRET,response:field('token',2048)})});
 const check=await verify.json(); if(!check.success||check.hostname!==new URL(request.url).hostname)return reply({error:'Verification failed. Try again.'},403);
 const id=crypto.randomUUID(); const insert=env.DB.prepare('INSERT INTO leads (id,kind,name,email,company,details,preferred_time,timezone) VALUES (?,?,?,?,?,?,?,?)').bind(id,kind,name,email,company,details,time||null,zone||null);
 if(project){
   const extra=env.DB.prepare('INSERT INTO project_requests (lead_id,service,urgency,budget,delivery) VALUES (?,?,?,?,?)')
    .bind(id,b.service,b.urgency,b.budget,b.delivery.trim());
   await env.DB.batch([insert,extra]);
 }else await insert.run();
 if(!env.AI)console.warn('automatic_lead_score_missing_binding');
 else if(String(env.AI_AUTO_SCORE).trim().toLowerCase()!=='true')console.info('automatic_lead_score_disabled');
 else waitUntil((async()=>{try{
 const terms=['azure','aks','kubernetes','terraform','devops','gitops','ci/cd','sre','aws','gcp','helm','argocd','mobile','docker','monitoring','security','pipeline','consulting'].filter(t=>details.toLowerCase().includes(t));
 
 const result=await env.AI.run('@cf/google/gemma-4-26b-a4b-it',{messages:[{role:'system',content:'Rate technical relevance to cloud and DevOps consulting from 0 to 100. Return only an integer. Do not evaluate people or hiring suitability.'},{role:'user',content:JSON.stringify({kind,technicalTerms:terms})}],temperature:0,chat_template_kwargs:{enable_thinking:false},max_tokens:1024});
 const raw=String(result?.choices?.[0]?.message?.content ?? result?.response ?? '').trim();
 if(!/^\d{1,3}$/.test(raw)||Number(raw)>100){
   console.warn('automatic_lead_score_invalid_response',result?.choices?.[0]?.finish_reason,raw.length);return;
 }
 await env.DB.prepare('INSERT OR IGNORE INTO lead_scores (lead_id,score) VALUES (?,?)').bind(id,Number(raw)).run();
 console.info('automatic_lead_score_saved');
 }catch(error){console.warn('automatic_lead_score_failed',Number(error?.code)||String(error?.message).match(/\b\d{4,5}\b/)?.[0]||'unknown')}})());
 return reply({id,message:project?'Quotation request received for review.':'Request received. This is not a confirmed appointment.'},201);
 }catch{return reply({error:'Unable to submit. Please try again or use LinkedIn.'},503);}
}

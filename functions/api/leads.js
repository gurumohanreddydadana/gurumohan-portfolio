export async function onRequestPost({request,env}) {
 const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
 if(request.headers.get('origin')!==new URL(request.url).origin)return reply({error:'Invalid origin'},403);
 if(!env.DB || !env.TURNSTILE_SECRET)return reply({error:'Enquiries are not configured yet. Please contact Guru on LinkedIn.'},503);
 try {
 const raw=await request.text(); if(raw.length>12000)return reply({error:'Request too large'},413);
 const b=JSON.parse(raw); const field=(k,n)=>typeof b[k]==='string'?b[k].trim().slice(0,n):'';
 const kind=field('kind',30),name=field('name',100),email=field('email',254),company=field('company',150),details=field('details',3000),time=field('preferred_time',40),zone=field('timezone',80);
 if(!['recruiter','freelance','interview'].includes(kind)||!name||!/^\S+@\S+\.\S+$/.test(email)||!details||b.consent!==true)return reply({error:'Complete required fields and consent.'},400);
 if(kind==='interview'&&(!time||!zone||!Number.isFinite(Date.parse(time))||Date.parse(time)<=Date.now()))return reply({error:'Choose a future interview time.'},400);
 const verify=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret:env.TURNSTILE_SECRET,response:field('token',2048)})});
 const check=await verify.json(); if(!check.success||check.hostname!==new URL(request.url).hostname)return reply({error:'Verification failed. Try again.'},403);
 const id=crypto.randomUUID(); await env.DB.prepare('INSERT INTO leads (id,kind,name,email,company,details,preferred_time,timezone) VALUES (?,?,?,?,?,?,?,?)').bind(id,kind,name,email,company,details,time||null,zone||null).run();
 return reply({id,message:'Request received. This is not a confirmed appointment.'},201);
 }catch{return reply({error:'Unable to submit. Please try again or use LinkedIn.'},503);}
}

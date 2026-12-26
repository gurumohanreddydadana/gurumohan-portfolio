const form=document.getElementById('lead-form'), statusEl=document.getElementById('lead-status'), kind=document.getElementById('lead-kind'), time=document.getElementById('lead-time');
const project=document.getElementById('project-fields');
function syncType(){
 project.disabled=project.hidden=kind.value!=='freelance';
 time.querySelector('input').disabled=kind.value!=='interview';
 time.hidden=kind.value!=='interview';time.querySelector('input').required=!time.hidden;
}
kind.addEventListener('change',syncType);
syncType();
let widget;
(async()=>{try{const r=await fetch('/api/config');const c=await r.json();if(c.bookingUrl){const u=new URL(c.bookingUrl);if(u.protocol==='https:'&&['calendar.google.com','calendar.app.google'].includes(u.hostname)){const a=document.getElementById('booking-link');a.href=u.href;a.hidden=false;}}if(!c.siteKey)throw Error();const s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.onload=()=>{widget=turnstile.render('#lead-challenge',{sitekey:c.siteKey});form.querySelector('button').disabled=false;};document.head.append(s);}catch{statusEl.textContent='Online enquiries are not activated. Please contact Guru via LinkedIn.';}})();
form.addEventListener('submit',async e=>{e.preventDefault();const btn=form.querySelector('button');btn.disabled=true;try{const data=Object.fromEntries(new FormData(form));data.consent=form.elements.consent.checked;data.token=turnstile.getResponse(widget);data.timezone=Intl.DateTimeFormat().resolvedOptions().timeZone;if(data.preferred_time)data.preferred_time=new Date(data.preferred_time).toISOString();const r=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const out=await r.json();statusEl.textContent=r.ok?out.message+' Reference: '+out.id:out.error;if(r.ok){document.dispatchEvent(new CustomEvent('lead-saved',{detail:{kind:data.kind}}));form.reset();kind.dispatchEvent(new Event('change'));}}catch{statusEl.textContent='Submission failed. Please try again.';}finally{turnstile.reset(widget);btn.disabled=false;}});

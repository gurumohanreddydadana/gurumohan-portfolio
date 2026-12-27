const form=document.getElementById('lead-form'), statusEl=document.getElementById('lead-status'), kind=document.getElementById('lead-kind'), time=document.getElementById('lead-time');
const project=document.getElementById('project-fields');
function syncType(){
 project.disabled=project.hidden=kind.value!=='freelance';
 time.querySelector('input').disabled=kind.value!=='interview';
 time.hidden=kind.value!=='interview';time.querySelector('input').required=!time.hidden;
}
kind.addEventListener('change',syncType);
syncType();
const message=window.grdText;
let widget;
(async()=>{try{const r=await fetch('/api/config');const c=await r.json();if(c.bookingUrl){const u=new URL(c.bookingUrl);if(u.protocol==='https:'&&['calendar.google.com','calendar.app.google'].includes(u.hostname)){const a=document.getElementById('booking-link');a.href=u.href;a.hidden=false;}}if(!c.siteKey)throw Error();const s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.onload=()=>{widget=turnstile.render('#lead-challenge',{sitekey:c.siteKey});form.querySelector('button').disabled=false;};document.head.append(s);}catch{statusEl.textContent=message('Online enquiries are unavailable. Contact Guru via LinkedIn.','ఆన్‌లైన్ ఫారం అందుబాటులో లేదు. LinkedInలో గురును సంప్రదించండి.','ऑनलाइन फ़ॉर्म उपलब्ध नहीं है। LinkedIn पर गुरु से संपर्क करें।');}})();
form.addEventListener('submit',async e=>{e.preventDefault();const btn=form.querySelector('button');btn.disabled=true;try{const data=Object.fromEntries(new FormData(form));data.consent=form.elements.consent.checked;data.token=turnstile.getResponse(widget);data.timezone=Intl.DateTimeFormat().resolvedOptions().timeZone;if(data.preferred_time)data.preferred_time=new Date(data.preferred_time).toISOString();const r=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const out=await r.json();statusEl.textContent=r.ok?(data.kind==='freelance'
 ? message('Quotation request received for review.','ధర ప్రతిపాదన అభ్యర్థన అందింది.','कोटेशन अनुरोध प्राप्त हुआ।')
 : message('Request received. Appointment not confirmed.','అభ్యర్థన అందింది. అపాయింట్‌మెంట్ ఇంకా నిర్ధారించలేదు.','अनुरोध मिला। अपॉइंटमेंट की पुष्टि अभी नहीं हुई है।'))
 +message(' Reference: ',' సూచన సంఖ్య: ',' संदर्भ: ')+out.id:out.error;if(r.ok){document.dispatchEvent(new CustomEvent('lead-saved',{detail:{kind:data.kind}}));form.reset();kind.dispatchEvent(new Event('change'));}}catch{statusEl.textContent=message('Submission failed. Please try again.','పంపడం విఫలమైంది. మళ్లీ ప్రయత్నించండి.','अनुरोध नहीं भेजा गया। फिर कोशिश करें।');}finally{turnstile.reset(widget);btn.disabled=false;}});

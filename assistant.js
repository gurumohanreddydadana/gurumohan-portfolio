(()=>{const entries=[
[/experience|career|years|worked|employment|background|about|who is|resume|cv/i,'Guru has 11 years of IT experience, including 7+ in Azure and DevOps. His résumé lists iSpace (Jun 2025–Nov 2026), PwC (May 2021–Oct 2024), Orcapod and Venus Universal.','View résumé','resume.html'],
[/mobile|android|ios|xcode|gradle|signing|testflight/i,'Guru has three years of combined Android and iOS CI/CD experience across iSpace and PwC, including Gradle, Xcode, signing, TestFlight and release automation.','View résumé','resume.html'],
[/kubernetes|aks|helm|cluster|gitops|microservice/i,'Guru supported 5+ AKS clusters and 30+ microservices at iSpace. His experience includes Helm, RBAC, scaling, network policies and troubleshooting.','Explore projects','#projects'],
[/terraform|azure|aws|gcp|cloud|infrastructure/i,'Azure is Guru’s primary cloud. He works with Terraform, AKS, ACR, Key Vault and Azure DevOps, with additional AWS and GCP experience.','View résumé','resume.html'],
[/ai|mlops|openai|agent/i,'Guru contributed to an AI/MLOps project involving Azure OpenAI-oriented infrastructure, secure CI/CD, managed identity and monitoring.','View résumé','resume.html'],
[/study|learn|lab|tutorial|training/i,'The DevOps Study Desk covers cloud, Kubernetes, GitOps, CI/CD, secrets and AI-assisted troubleshooting. Some resources may require access.','Open Study Desk','https://study.grdlabs.in/'],
[/app|game|download|play store|portfolio/i,'Guru develops independent apps and games, including Women Trends: AI Photo Frames, Quotelyra and Ring & Rope Escape.','Apps & games','#apps'],
[/hire|contact|freelance|rate|price|available|join|consult|job|recruit/i,'Guru offers cloud automation, Kubernetes, CI/CD, mobile DevOps and reliability consulting. His December 2026 résumé lists immediate availability; confirm current availability and rates directly.','Contact Guru','https://www.linkedin.com/in/gurumohan-reddy-552846319'],
[/certif|education|degree/i,'Guru’s résumé lists Azure Solutions Architect Expert, Azure DevOps Engineer Expert, Azure Administrator and Terraform Associate, plus a B.Tech in ECE. Current certification validity should be confirmed.','View résumé','resume.html'],
[/pipeline|cicd|ci\/cd|jenkins|deployment|automation/i,'Guru builds reusable CI/CD pipelines with Azure DevOps and GitHub Actions, with Helm delivery, canary and blue-green strategies. His résumé reports a 40% deployment-time improvement at PwC.','View résumé','resume.html']];
const root=document.createElement('aside');root.id='guru-assistant';root.innerHTML=`<button id="ga-toggle" aria-expanded="false" aria-controls="ga-panel">✦ Ask Guru AI</button><section id="ga-panel" hidden aria-label="Portfolio assistant"><div class="ga-head"><strong>✦ Ask Guru AI</strong><button id="ga-close" aria-label="Close assistant">×</button></div><div id="ga-log" role="log" aria-live="polite"></div><div class="ga-chips"></div><div id="voice-row"><button id="ga-mic" type="button"></button><button id="ga-read" type="button"></button></div><div role="status" id="voice-status"></div><form id="ga-form"><input id="ga-input" aria-label="Your question" placeholder="Ask about Guru…" maxlength="500" required><button type="submit">Send</button></form><small>AI answers may be inaccurate. Questions are sent to Cloudflare AI when available. Do not enter sensitive information.</small></section>`;document.body.append(root);const $=s=>root.querySelector(s),panel=$('#ga-panel'),toggle=$('#ga-toggle'),log=$('#ga-log'),input=$('#ga-input');function add(t,user=false,link){let el=document.createElement('div');el.className=user?'ga-user':'ga-bot';el.textContent=t;if(link){let a=document.createElement('a');a.href=link[1];a.textContent=link[0]+' ↗';el.append(document.createElement('br'),a)}log.append(el);log.scrollTop=log.scrollHeight}function open(v){panel.hidden=!v;toggle.setAttribute('aria-expanded',String(v));if(v)input.focus();else {stopVoice();toggle.focus()}}// Only link to reviewed, local service pages. Never use model-provided URLs.
function serviceLink(q){
 const routes=[
  [/reject(?:ed|ion)|policy appeal|తిరస్కరణ|अस्वीकृत/i,'app-rejection-fix','App rejection support','యాప్ తిరస్కరణ సహాయం','ऐप अस्वीकृति सहायता'],
  [/play\s*store|google play|ప్లే స్టోర్|प्ले स्टोर/i,'play-store-submission','Google Play submission','Google Play సమర్పణ','Google Play सबमिशन'],
  [/app\s*store|యాప్ స్టోర్|ऐप स्टोर/i,'app-store-submission','App Store submission','App Store సమర్పణ','App Store सबमिशन'],
  [/android|gradle|ఆండ్రాయిడ్|एंड्रॉइड/i,'android-cicd','Android CI/CD'],
  [/\bios\b|xcode|testflight/i,'ios-cicd','iOS CI/CD'],
  [/mobile|మొబైల్|मोबाइल/i,'mobile','Mobile CI/CD','మొబైల్ CI/CD','मोबाइल CI/CD'],
  [/kubernetes|\baks\b|helm/i,'kubernetes','Kubernetes'],
  [/terraform/i,'terraform','Terraform'],
  [/azure/i,'azure-devops','Azure DevOps'],
  [/devops|ci\/cd|pipeline/i,'devops-consulting','DevOps consulting','DevOps సలహా','DevOps परामर्श']
 ];
 const row=routes.find(([pattern])=>pattern.test(q));
 if(row)return [row.length===5?tr(...row.slice(2)):row[2],'/service-'+row[1]];
}
const history=[];let busy=false;async function ask(q){q=q.trim().slice(0,500);if(!q||busy)return;busy=true;stopVoice();add(q,true);input.value='';
if(/^(?:apps?\s*(?:&|and)\s*games|apps|games)$|(?:show|view|browse|see|your|all) (?:your |the )?(?:android |ios |mobile )?(?:apps|games|app portfolio)|యాప్‌లు|ऐप्स/i.test(q)){
 lastAnswer=tr('Browse my Android and iOS apps. Select an icon to open the store listing.','నా Android, iOS యాప్‌లను చూడండి. స్టోర్‌లో తెరవడానికి ఐకాన్ నొక్కండి.','मेरे Android और iOS ऐप्स देखें। स्टोर में खोलने के लिए आइकन चुनें।');
 add(lastAnswer,false,[tr('All apps','అన్ని యాప్‌లు','सभी ऐप्स'),'#apps']);
 log.lastElementChild.querySelector('a').onclick=()=>open(false);
 busy=false;labels();return;
}
if(/\b(?:demo|walkthrough|demonstration)\b|డెమో|डेमो/i.test(q)){
 lastAnswer=tr('Choose a service and describe what you want to see. Guru will review your request and agree on a time with you.','సేవను ఎంచుకుని ఏం చూడాలో చెప్పండి. గురు మీతో సమయం నిర్ణయిస్తారు.','सेवा चुनें और बताएँ कि आप क्या देखना चाहते हैं। गुरु आपके साथ समय तय करेंगे।');
 add(lastAnswer,false,[tr('Request a demo','డెమో కోరండి','डेमो का अनुरोध करें'),'#request-demo']);
 log.lastElementChild.querySelector('a').onclick=()=>open(false);
 busy=false;labels();return;
}
if(q===contactChip.textContent || /\b(?:contact|reach (?:you|guru|him|out)|phone|telephone|call|whats\s*app|e-?mail|hire guru|enquir(?:y|ies)|inquir(?:y|ies)|get in touch|talk to guru)\b|సంప్రదించ|కాల్|వాట్సా|ఫోన్|संपर्क|कॉल|फ़ोन|फोन|व्हाट्स/i.test(q)){
 const links=document.getElementById('direct-contact').cloneNode(true);
 links.removeAttribute('id');
 const number=links.querySelector('[href^="tel:"]').getAttribute('href').slice(4);
 lastAnswer=tr(
  'Call or WhatsApp Guru at '+number+', or use the enquiry form for a project, job or interview request.',
  'గురుకు '+number+' నంబర్‌లో కాల్ లేదా WhatsApp చేయండి. ప్రాజెక్ట్, ఉద్యోగం లేదా ఇంటర్వ్యూ కోసం ఫారం పంపండి.',
  'गुरु को '+number+' पर कॉल या WhatsApp करें। प्रोजेक्ट, नौकरी या इंटरव्यू के लिए फ़ॉर्म भरें।'
 );
 add(lastAnswer);
 links.querySelector('[href="#enquiries"]').addEventListener('click',()=>open(false));
 log.lastElementChild.append(links);
 log.scrollTop=log.scrollHeight;
 busy=false;labels();return;
}
input.disabled=true;history.push({role:'user',content:q});const status=document.createElement('div');status.className='ga-bot';status.textContent=tr('Thinking…','ఆలోచిస్తున్నాను…','सोच रहा हूँ…');log.append(status);try{const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({language:lang.value,messages:history.slice(-9)}),signal:AbortSignal.timeout(20000)});if(!response.ok)throw Error('Unavailable');const data=await response.json();if(typeof data.answer!=='string')throw Error('Invalid response');lastAnswer=data.answer;add(data.answer,false,serviceLink(q));history.push({role:'assistant',content:data.answer.slice(0,1500)});}catch{
 const service=serviceLink(q);
 if(service){
   lastAnswer=tr('AI is unavailable. See the related service below.','AI అందుబాటులో లేదు. సంబంధిత సేవను క్రింద చూడండి.','AI उपलब्ध नहीं है। संबंधित सेवा नीचे देखें।');
   add(lastAnswer,false,service);
   return;
 }
 let found=entries.find(e=>e[0].test(q));let answer=found?found[1]:'Please contact Guru directly for further details.';lastAnswer=answer;add('Offline FAQ: '+answer,false,found?found.slice(2):['LinkedIn','https://www.linkedin.com/in/gurumohan-reddy-552846319']);history.push({role:'assistant',content:answer});}finally{status.remove();busy=false;input.disabled=false;labels();if(!panel.hidden)input.focus();}}toggle.onclick=()=>open(panel.hidden);$('#ga-close').onclick=()=>open(false);root.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});$('#ga-form').onsubmit=e=>{e.preventDefault();ask(input.value)};const contactChip=document.createElement('button');
contactChip.textContent='Contact Guru';
contactChip.onclick=()=>ask(contactChip.textContent);
$('.ga-chips').append(contactChip);
for(let q of ['Experience','Hire Guru','Kubernetes','Mobile CI/CD','Study Desk','Apps & games']){let b=document.createElement('button');b.textContent=q;b.onclick=()=>ask(b.textContent);$('.ga-chips').append(b)}add('Hello! I can help you explore Guru’s professional background, services and projects. What would you like to know?');
const lang=document.getElementById('language'),tr=window.grdText;
const locale=()=>({en:'en-IN',te:'te-IN',hi:'hi-IN'})[lang.value];
const mic=$('#ga-mic'),read=$('#ga-read'),notice=$('#voice-status');
const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
let playback=null,listening=null,lastAnswer='',speaking=false;
function stopVoice(){
 if(listening){const active=listening;listening=null;active.abort()}
 playback=null;if(speaking)window.speechSynthesis.cancel();
 speaking=false;notice.textContent='';labels();
}
function labels(){
 mic.textContent=listening?tr('Stop','ఆపండి','रोकें'):tr('Speak','మాట్లాడండి','बोलें');
 read.textContent=speaking?tr('Stop audio','ఆడియో ఆపండి','आवाज़ रोकें'):tr('Read reply','వినండి','जवाब सुनें');
 mic.disabled=!Recognition||busy;read.disabled=!window.speechSynthesis||!lastAnswer;
 input.placeholder=tr('Ask about Guru…','గురు గురించి అడగండి…','गुरु के बारे में पूछें…');
 input.setAttribute('aria-label',input.placeholder);
 $('#ga-panel small').textContent=tr('Speech may use your browser’s voice service. Review before sending to Cloudflare AI. Avoid private details. AI may make mistakes.','మీ బ్రౌజర్ వాయిస్ సేవను వాడవచ్చు. Cloudflare AIకి పంపే ముందు తనిఖీ చేయండి. వ్యక్తిగత వివరాలు ఇవ్వవద్దు. AI పొరపాట్లు చేయవచ్చు.','ब्राउज़र की आवाज़ सेवा इस्तेमाल हो सकती है। Cloudflare AI को भेजने से पहले जाँचें। निजी जानकारी न दें। AI गलत हो सकता है।');
 if(!Recognition)notice.textContent=tr('Voice input unavailable. Type a question.','వాయిస్ అందుబాటులో లేదు. టైప్ చేయండి.','आवाज़ उपलब्ध नहीं है। टाइप करें।');
}
mic.onclick=()=>{
 const wasListening=!!listening;stopVoice();if(wasListening)return;
 let rec;try{rec=listening=new Recognition()}catch{notice.textContent=tr("Voice unavailable. Type instead.","టైప్ చేయండి.","टाइप करें।");return}rec.lang=locale();rec.interimResults=false;
 const fail=()=>{notice.textContent=tr('Could not hear you. Check microphone access or type.','మైక్ అనుమతి చూడండి లేదా టైప్ చేయండి.','माइक की अनुमति जाँचें या टाइप करें।');listening=null;labels()};
 rec.onresult=e=>{if(listening!==rec)return;input.value=(input.value+' '+e.results[0][0].transcript).trim().slice(0,500);input.focus()};
 rec.onerror=()=>{if(listening===rec)fail()};
 rec.onend=()=>{if(listening===rec){listening=null;notice.textContent='';labels()}};
 try{rec.start();notice.textContent=tr('Listening…','వింటున్నాను…','सुन रहा हूँ…');labels()}catch{fail()}
};
read.onclick=()=>{
 const wasSpeaking=speaking;stopVoice();if(wasSpeaking||!lastAnswer)return;
 const utterance=playback=new SpeechSynthesisUtterance(lastAnswer);
 utterance.lang=locale();
 const voice=window.speechSynthesis.getVoices().find(v=>v.lang.replace("_","-").toLowerCase()===locale().toLowerCase());if(voice)utterance.voice=voice;speaking=true;labels();
 utterance.onend=()=>{if(playback!==utterance)return;speaking=false;labels()};
 utterance.onerror=()=>{if(playback!==utterance)return;if(speaking)notice.textContent=tr('Audio unavailable','ఆడియో అందుబాటులో లేదు','आवाज़ उपलब्ध नहीं है');speaking=false;labels()};
 try{window.speechSynthesis.speak(utterance)}catch{utterance.onerror()}
};
lang.addEventListener('change',()=>{lastAnswer='';stopVoice()});
window.addEventListener('pagehide',stopVoice);
window.grdTranslate();labels();
})();
(()=>{
const $=id=>document.getElementById(id), picker=$('language');
try{const l=localStorage.getItem('grd-lang');if(['en','te','hi'].includes(l))picker.value=l}catch{}
const t=window.grdText=(en,te,hi)=>[en,te,hi][picker.selectedIndex]||en;
const direct=$('direct-contact');
for(const link of direct.querySelectorAll('a:not([href^="#"])')){
 $('form-contact').append(link.cloneNode(true));
}
const phrases=`Interactive simulation|ఇంటరాక్టివ్ సిమ్యులేషన్|इंटरैक्टिव सिमुलेशन
Launch dental simulation ↗|డెంటల్ సిమ్యులేషన్ తెరవండి ↗|डेंटल सिमुलेशन खोलें ↗
Register a fictional patient, book a 30-minute visit and test a double booking. Explore how Azure DevOps moves the clinic from Docker Compose to AKS.|ఒక కల్పిత రోగిని నమోదు చేసి, 30 నిమిషాల అపాయింట్‌మెంట్ బుక్ చేయండి. అదే సమయాన్ని మళ్లీ బుక్ చేసి చూడండి. Azure DevOps ద్వారా Docker Compose నుంచి AKS వరకు ప్రయాణాన్ని తెలుసుకోండి.|एक काल्पनिक मरीज़ दर्ज करें, 30 मिनट का समय बुक करें और दोबारा उसी समय की बुकिंग आज़माएँ। Azure DevOps के ज़रिए Docker Compose से AKS तक के चरण देखें।
All apps|అన్ని యాప్‌లు|सभी ऐप्स
Request a demo|డెమో కోరండి|डेमो का अनुरोध करें
Demo request|డెమో అభ్యర్థన|डेमो अनुरोध
One-to-one walkthrough|మీ కోసం ప్రత్యేక డెమో|व्यक्तिगत डेमो
What would you like to see? Tell Guru about your current setup and the problem you want to solve.|మీరు ఏం చూడాలనుకుంటున్నారు? ప్రస్తుతం వాడుతున్న టూల్స్, పరిష్కరించాల్సిన సమస్య గురించి గురుకు చెప్పండి.|आप क्या देखना चाहते हैं? गुरु को अपने मौजूदा सेटअप और समस्या के बारे में बताएँ।
For example, you could walk through an Android release, an Azure deployment or a Kubernetes rollback.|ఉదాహరణకు Android విడుదల, Azure డిప్లాయ్‌మెంట్ లేదా Kubernetes రోల్‌బ్యాక్ చూడవచ్చు.|उदाहरण के लिए Android रिलीज़, Azure डिप्लॉयमेंट या Kubernetes रोलबैक देखें।
What happens next?|తర్వాత ఏం జరుగుతుంది?|आगे क्या होगा?
Guru reviews your requirements, agrees on a time with you and tailors the walkthrough to your project.|గురు మీ అవసరాలను పరిశీలించి, మీతో సమయం నిర్ణయించి, మీ ప్రాజెక్ట్‌కు తగిన డెమో సిద్ధం చేస్తారు.|गुरु आपकी ज़रूरतें समझकर आपके साथ समय तय करेंगे और आपके प्रोजेक्ट के अनुसार डेमो तैयार करेंगे।
Share your requirements|మీ అవసరాలు తెలియజేయండి|अपनी ज़रूरतें बताएँ
No budget required. Meeting time is confirmed separately.|బడ్జెట్ చెప్పాల్సిన అవసరం లేదు. సమావేశ సమయం విడిగా నిర్ధారిస్తాము.|बजट बताना ज़रूरी नहीं है। बैठक के समय की पुष्टि अलग से होगी।
Preferred day, time and time zone (optional)|మీకు అనుకూలమైన రోజు, సమయం, టైమ్ జోన్ (ఐచ్ఛికం)|पसंदीदा दिन, समय और समय क्षेत्र (वैकल्पिक)
What do you use today, and what should the demo show?|ఇప్పుడు ఏం వాడుతున్నారు? డెమోలో ఏం చూడాలనుకుంటున్నారు?|आप अभी क्या इस्तेमाल करते हैं और डेमो में क्या देखना चाहते हैं?
Call Guru|గురుకు కాల్ చేయండి|गुरु को कॉल करें
Send an enquiry|వివరాలు పంపండి|पूछताछ भेजें
Contact Guru|గురును సంప్రదించండి|गुरु से संपर्क करें
Skip to content|విషయానికి వెళ్లండి|मुख्य सामग्री पर जाएँ
Property management application project with FastAPI and PostgreSQL.|FastAPI, PostgreSQLతో రూపొందించిన వసతి గృహ నిర్వహణ ప్రాజెక్ట్.|FastAPI और PostgreSQL पर आधारित आवास प्रबंधन प्रोजेक्ट।
Project quotation|ప్రాజెక్ట్ ధర ప్రతిపాదన|प्रोजेक्ट का कोटेशन
Service required|కావాల్సిన సేవ|आवश्यक सेवा
Choose a service|సేవ ఎంచుకోండి|सेवा चुनें
Cloud infrastructure|క్లౌడ్ మౌలిక వసతులు|क्लाउड इन्फ्रास्ट्रक्चर
DevOps consulting|DevOps సలహా|DevOps परामर्श
Mobile CI/CD|మొబైల్ CI/CD|मोबाइल CI/CD
Store submission|స్టోర్ సమర్పణ|स्टोर सबमिशन
Other project|ఇతర ప్రాజెక్ట్|अन्य प्रोजेक्ट
Desired start|పని ప్రారంభం|काम कब शुरू हो
Flexible|వీలును బట్టి|लचीला
Within 7 days|7 రోజుల్లో|7 दिनों में
Within 30 days|30 రోజుల్లో|30 दिनों में
Project budget (USD)|ప్రాజెక్ట్ బడ్జెట్ (USD)|प्रोजेक्ट बजट (USD)
To discuss|చర్చించాలి|बात करके तय करें
Under $500|$500 కంటే తక్కువ|$500 से कम
$5,000 or more|$5,000 లేదా ఎక్కువ|$5,000 या अधिक
Expected delivery or milestones|గడువు లేదా పని దశలు|डिलीवरी या पड़ाव
Describe deliverables, constraints and success criteria below. A quotation follows review.|పని ఫలితాలు, పరిమితులు, విజయ ప్రమాణాలు క్రింద రాయండి. సమీక్ష తర్వాత ధర ప్రతిపాదిస్తాం.|नीचे अपेक्षित परिणाम, सीमाएँ और सफलता के मानदंड लिखें। समीक्षा के बाद कोटेशन तैयार होगा।
My background spans system administration, enterprise cloud delivery, infrastructure as code, container orchestration and mobile release engineering. I also build and publish independent apps and games.|సిస్టమ్ అడ్మినిస్ట్రేషన్, క్లౌడ్, ఇన్‌ఫ్రాస్ట్రక్చర్ యాజ్ కోడ్, కంటైనర్లు, మొబైల్ విడుదలలపై పనిచేశాను. సొంత యాప్‌లు, గేమ్‌లు కూడా ప్రచురిస్తాను.|मैंने सिस्टम प्रशासन, एंटरप्राइज़ क्लाउड, इंफ्रास्ट्रक्चर ऐज़ कोड, कंटेनर और मोबाइल रिलीज़ पर काम किया है। मैं अपने ऐप और गेम भी प्रकाशित करता हूँ।
Cloud & infrastructure|క్లౌడ్ సేవలు|क्लाउड सेवाएँ
Delivery & reliability|డెలివరీ మరియు విశ్వసనీయత|डिलीवरी और विश्वसनीयता
Credentials|అర్హతలు|योग्यताएँ
Cloud automation|క్లౌడ్ ఆటోమేషన్|क्लाउड ऑटोमेशन
Kubernetes & platform engineering|Kubernetes మరియు ప్లాట్‌ఫారమ్ ఇంజనీరింగ్|Kubernetes और प्लेटफ़ॉर्म इंजीनियरिंग
CI/CD optimization|CI/CD మెరుగుదల|CI/CD सुधार
Mobile DevOps|మొబైల్ DevOps|मोबाइल DevOps
Reliability consulting|విశ్వసనీయతపై సలహాలు|विश्वसनीयता पर परामर्श
Read engineering case studies|కేస్ స్టడీలు చదవండి|केस स्टडी पढ़ें
Explore GitHub repositories ↗|GitHub ప్రాజెక్టులు చూడండి ↗|GitHub प्रोजेक्ट देखें ↗
Open DevOps Study Desk ↗|DevOps అధ్యయన కేంద్రం తెరవండి ↗|DevOps अध्ययन केंद्र खोलें ↗
My hands-on learning hub for cloud infrastructure, platform engineering, production troubleshooting and interview preparation.|క్లౌడ్, ప్లాట్‌ఫారమ్ ఇంజనీరింగ్, ప్రొడక్షన్ సమస్యల పరిష్కారం, ఇంటర్వ్యూ సన్నాహాల కోసం సాధన కేంద్రం.|क्लाउड, प्लेटफ़ॉर्म इंजीनियरिंग, प्रोडक्शन समस्याओं और इंटरव्यू की तैयारी के लिए अभ्यास केंद्र।
Open to DevOps consulting, platform engineering, mobile CI/CD and freelance collaborations.|DevOps కన్సల్టింగ్, ప్లాట్‌ఫారమ్ ఇంజనీరింగ్, మొబైల్ CI/CD మరియు ఫ్రీలాన్స్ ప్రాజెక్టులకు అందుబాటులో ఉన్నాను.|DevOps परामर्श, प्लेटफ़ॉर्म इंजीनियरिंग, मोबाइल CI/CD और फ्रीलांस प्रोजेक्ट के लिए उपलब्ध हूँ।
Submit a project, job opportunity or preferred interview time. Interview requests require confirmation.|ప్రాజెక్ట్, ఉద్యోగం లేదా ఇంటర్వ్యూ సమయం పంపండి. ఇంటర్వ్యూకు నిర్ధారణ అవసరం.|प्रोजेक्ट, नौकरी या इंटरव्यू का समय भेजें। इंटरव्यू के लिए पुष्टि ज़रूरी है।
Analyze match|పోలిక చూడండి|मिलान जाँचें
Suggest hours with AI|AIతో సమయం అంచనా వేయండి|AI से समय का अनुमान लें
Calculate estimate|అంచనా లెక్కించండి|अनुमान निकालें
About|పరిచయం|परिचय
Experience|అనుభవం|अनुभव
Services|సేవలు|सेवाएँ
Projects|ప్రాజెక్టులు|प्रोजेक्ट
Readiness|సన్నద్ధత|तैयारी
Apps|యాప్‌లు|ऐप्स
Study Desk|అధ్యయనం|अध्ययन
Blog|బ్లాగ్|ब्लॉग
Contact|సంప్రదించండి|संपर्क
For businesses|వ్యాపారాల కోసం|व्यवसायों के लिए
For recruiters|రిక్రూటర్ల కోసం|भर्तीकर्ताओं के लिए
DevOps & Cloud Infrastructure|DevOps & క్లౌడ్ మౌలిక సదుపాయాలు|DevOps और क्लाउड इंफ्रास्ट्रक्चर
for growing tech teams|వృద్ధి చెందుతున్న టెక్ బృందాల కోసం|बढ़ती तकनीकी टीमों के लिए
DevOps & Platform Engineer|DevOps & ప్లాట్‌ఫారమ్ ఇంజనీర్|DevOps और प्लेटफ़ॉर्म इंजीनियर
Discuss a job opportunity|ఉద్యోగం గురించి మాట్లాడండి|नौकरी पर बात करें
Discuss your infrastructure|మీ క్లౌడ్ అవసరాలు చర్చించండి|क्लाउड ज़रूरतों पर चर्चा करें
Explore my work|నా పని చూడండి|मेरा काम देखें
View résumé|రెజ్యూమే చూడండి|रिज़्यूमे देखें
Years in IT|ఐటీలో సంవత్సరాలు|आईटी में वर्ष
Years in DevOps|DevOpsలో సంవత్సరాలు|DevOps में वर्ष
Engineering with a product mindset.|ఉత్పత్తిపై దృష్టితో ఇంజనీరింగ్|उत्पाद केंद्रित इंजीनियरिंग
Building reliable platforms at scale.|పెద్ద స్థాయిలో నమ్మదగిన ప్లాట్‌ఫారమ్‌లు|बड़े पैमाने पर भरोसेमंद प्लेटफ़ॉर्म
How I can help your team|మీ బృందానికి నా సేవలు|आपकी टीम के लिए मेरी सेवाएँ
Technology toolkit|సాంకేతిక సాధనాలు|तकनीकी उपकरण
From commit to production|కోడ్ నుంచి ప్రొడక్షన్ వరకు|कोड से प्रोडक्शन तक
Run pipeline simulation|పైప్‌లైన్ డెమో చూడండి|पाइपलाइन डेमो चलाएँ
Startup infrastructure readiness|స్టార్టప్ మౌలిక సదుపాయాల అంచనా|स्टार्टअप इंफ्रास्ट्रक्चर की तैयारी
Reset|మళ్లీ ప్రారంభించండి|फिर शुरू करें
Discuss improvements|మెరుగుదలలు చర్చించండి|सुधार पर चर्चा करें
Engineering & product projects|ఇంజనీరింగ్ ప్రాజెక్టులు|इंजीनियरिंग प्रोजेक्ट
Apps & games|యాప్‌లు & ఆటలు|ऐप्स और गेम
Let's build something reliable.|కలిసి నిర్మిద్దాం|मिलकर कुछ भरोसेमंद बनाएँ
Start a conversation|సంభాషణ ప్రారంభించండి|बातचीत शुरू करें
Book a 30-minute Google Meet|30 నిమిషాల Google Meet బుక్ చేయండి|30 मिनट की Google Meet बुक करें
Request a call|కాల్ కోరండి|कॉल का अनुरोध करें
Get a quote|ధర అంచనా పొందండి|लागत पूछें
Enquiry type|విచారణ రకం|संपर्क का कारण
Recruitment opportunity|ఉద్యోగ అవకాశం|नौकरी का अवसर
Freelance project|ఫ్రీలాన్స్ ప్రాజెక్ట్|फ्रीलांस प्रोजेक्ट
Interview request|ఇంటర్వ్యూ అభ్యర్థన|इंटरव्यू अनुरोध
Name|పేరు|नाम
Work email|ఆఫీస్ ఇమెయిల్|कार्यस्थल का ईमेल
Company|కంపెనీ|कंपनी
Job description or project requirements|ఉద్యోగ వివరాలు లేదా ప్రాజెక్ట్ అవసరాలు|नौकरी का विवरण या प्रोजेक्ट की ज़रूरतें
Preferred interview time (your local time)|ఇంటర్వ్యూ సమయం (మీ స్థానిక సమయం)|इंटरव्यू का समय (आपका स्थानीय समय)
Submit enquiry|విచారణ పంపండి|अनुरोध भेजें
I agree that Guru may store these details in Cloudflare and Google Workspace and contact me about this enquiry. Please do not submit confidential information.|ఈ వివరాలను Cloudflare, Google Workspaceలో నిల్వ చేసి ఈ విచారణపై నన్ను సంప్రదించడానికి గురుకు అనుమతిస్తున్నాను. రహస్య సమాచారం పంపవద్దు.|मैं गुरु को ये विवरण Cloudflare और Google Workspace में रखने और इस अनुरोध के बारे में मुझसे संपर्क करने की अनुमति देता/देती हूँ। गोपनीय जानकारी न भेजें।
Recruiter & client tools|రిక్రూటర్లు, క్లయింట్ల సాధనాలు|भर्तीकर्ताओं और ग्राहकों के उपकरण
✦ Ask Guru AI|✦ Guru AIని అడగండి|✦ Guru AI से पूछें
Send|పంపండి|भेजें
Hire Guru|గురును నియమించుకోండి|गुरु को नियुक्त करें
Hello! I can help you explore Guru’s professional background, services and projects. What would you like to know?|నమస్కారం! గురు అనుభవం, సేవలు లేదా ప్రాజెక్టుల గురించి అడగండి.|नमस्ते! गुरु के अनुभव, सेवाओं या प्रोजेक्ट के बारे में पूछें।`.split('\n').map(x=>x.split('|'));
const hero=document.querySelector('.hero p');
phrases.push([hero.textContent,'హైదరాబాద్‌కు చెందిన DevOps ఇంజనీర్‌ను. Azure, Kubernetes, CI/CD, AI ప్లాట్‌ఫారమ్‌లు, మొబైల్ యాప్‌లపై పనిచేస్తాను.','मैं हैदराबाद में DevOps इंजीनियर हूँ। Azure, Kubernetes, CI/CD, AI प्लेटफ़ॉर्म और मोबाइल ऐप पर काम करता हूँ।']);
phrases.push(...[["DevOps consulting","DevOps సలహా సేవలు","DevOps परामर्श"],["Azure DevOps consulting","Azure DevOps సలహా సేవలు","Azure DevOps परामर्श"],["AWS DevOps support","AWS DevOps సహాయం","AWS DevOps सहायता"],["GCP DevOps support","GCP DevOps సహాయం","GCP DevOps सहायता"],["Terraform automation","Terraform ఆటోమేషన్","Terraform स्वचालन"],["Android CI/CD automation","Android CI/CD ఆటోమేషన్","Android CI/CD स्वचालन"],["iOS CI/CD automation","iOS CI/CD ఆటోమేషన్","iOS CI/CD स्वचालन"],["Google Play Store submission","Google Play Storeకి యాప్ సమర్పణ","Google Play Store पर ऐप सबमिशन"],["Apple App Store submission","Apple App Storeకి యాప్ సమర్పణ","Apple App Store पर ऐप सबमिशन"],["App rejection resolution","యాప్ తిరస్కరణకు పరిష్కారం","ऐप अस्वीकृति का समाधान"],["AI-assisted DevOps","AI సహాయంతో DevOps","AI की मदद से DevOps"],["Startup DevOps support","స్టార్టప్‌లకు DevOps సహాయం","स्टार्टअप के लिए DevOps सहायता"],["Freelance DevOps engineering","ఫ్రీలాన్స్ DevOps సేవలు","फ्रीलांस DevOps सेवाएँ"],["Specialist consulting and release services","ప్రత్యేక సలహా మరియు విడుదల సేవలు","विशेष परामर्श और रिलीज़ सेवाएँ"]]);
const dictionary=new Map(phrases.map(row=>[row[0],row])), originals=new WeakMap();
const translate=window.grdTranslate=()=>{
 document.documentElement.lang=picker.value;
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const node=walker.currentNode;
  if(node.parentElement.closest('script,style,#language,.ga-user,#lead-status'))continue;
  const row=originals.get(node)||dictionary.get(node.data.trim());
  if(row){originals.set(node,row);node.data=t(...row)}
 }
};
const controls=[
 ['Can you restore a recent backup?','తాజా బ్యాకప్ పునరుద్ధరించగలరా?','क्या हाल का बैकअप बहाल कर सकते हैं?','Test a restore and record the recovery time.','రికవరీ సమయాన్ని పరీక్షించి నమోదు చేయండి.','बैकअप बहाल करके समय दर्ज करें।'],
 ['Are secrets outside source code?','రహస్య కీలు కోడ్‌కు బయట ఉన్నాయా?','क्या गुप्त कुंजियाँ कोड से अलग हैं?','Use a secret manager and rotate exposed keys.','సీక్రెట్ మేనేజర్ వాడి బయటపడిన కీలను మార్చండి.','सीक्रेट मैनेजर अपनाएँ और उजागर कुंजियाँ बदलें।'],
 ['Is production access role-based?','ప్రొడక్షన్ అనుమతులు పాత్రల ఆధారంగా ఉన్నాయా?','क्या प्रोडक्शन की अनुमति भूमिका पर आधारित है?','Review roles and remove excess privileges.','అదనపు అనుమతులు తొలగించండి.','अतिरिक्त अधिकार हटाएँ।'],
 ['Have you rehearsed rollback?','రోల్‌బ్యాక్ పరీక్షించారా?','क्या रोलबैक का अभ्यास किया है?','Rehearse reverting a release in staging.','స్టేజింగ్‌లో రోల్‌బ్యాక్ పరీక్షించండి.','स्टेजिंग में पिछला रिलीज़ बहाल करें।'],
 ['Do alerts reach an owner?','అలర్ట్‌లు బాధ్యులకు చేరతాయా?','क्या अलर्ट ज़िम्मेदार व्यक्ति तक पहुँचते हैं?','Test a service outage alert with the on-call owner.','ఆన్‌కాల్ బృందంతో అలర్ట్ పరీక్షించండి.','ऑन-कॉल टीम के साथ अलर्ट जाँचें।'],
 ['Do automated tests gate releases?','రిలీజ్ ముందు ఆటోమేటెడ్ టెస్టులు తప్పనిసరా?','क्या रिलीज़ से पहले टेस्ट अनिवार्य हैं?','Require passing tests before deployment.','టెస్టులు పాసైతేనే విడుదల చేయండి.','टेस्ट पास होने पर ही डिप्लॉय करें।'],
 ['Is infrastructure version controlled?','మౌలిక సదుపాయాల కోడ్ Gitలో ఉందా?','क्या इंफ्रास्ट्रक्चर कोड Git में है?','Version infrastructure definitions in Git.','ఇన్‌ఫ్రా కోడ్ Gitలో ఉంచండి.','इंफ्रा कोड Git में रखें।'],
 ['Do you monitor cloud spending?','క్లౌడ్ ఖర్చులను గమనిస్తున్నారా?','क्या क्लाउड खर्च पर नज़र रखते हैं?','Set budget alerts and assign a cost owner.','బడ్జెట్ అలర్ట్‌లు సెట్ చేసి బాధ్యత అప్పగించండి.','बजट अलर्ट और खर्च की ज़िम्मेदारी तय करें।']
];
const form=$('readiness'),result=$('readiness-result');
function update(){
 const values=Array.from(form.querySelectorAll('select'),e=>e.selectedIndex);
 const done=values.filter(Boolean).length;
 const bar=document.createElement('progress');bar.max=8;bar.value=done;
 bar.setAttribute('aria-label',t('Answered','సమాధానాలు','उत्तर'));
 result.replaceChildren(done+'/8 '+t('answered','సమాధానాలు','उत्तर'),bar);
 if(done!==8)return;
 const score=Math.round(values.reduce((sum,v)=>sum+v-1,0)/16*100);
 const list=document.createElement('ol');
 for(const v of [1,2])values.forEach((answer,i)=>{
   if(answer!==v)return;
   const li=document.createElement('li');li.textContent=t(...controls[i].slice(3));list.append(li);
 });
 result.append(score+'% · '+t('Self-reported coverage. Next actions','స్వీయ అంచనా. తదుపరి చర్యలు','स्व-मूल्यांकन। अगले कदम'),list);
 if(!list.children.length)result.append(t('Repeat after your next release.','తదుపరి విడుదల తర్వాత మళ్లీ పరీక్షించండి.','अगली रिलीज़ के बाद दोहराएँ।'));
}
function render(){
 translate();
 const selected=Array.from(form.querySelectorAll('select'),e=>e.selectedIndex);
 $('assessment-intro').textContent=t('Eight checks on this device only. No = 0, partial = ½, yes = 1.','ఈ పరికరంలోనే ఎనిమిది ప్రశ్నలు. లేదు = 0, కొంత = ½, ఉంది = 1.','इसी डिवाइस पर आठ सवाल। नहीं = 0, आंशिक = ½, हाँ = 1।');
 form.replaceChildren();
 controls.forEach((row,i)=>{
  const label=document.createElement('label'),select=document.createElement('select');
  t('Choose|No|Partial|Yes','ఎంచుకోండి|లేదు|కొంత|ఉంది','चुनें|नहीं|आंशिक|हाँ').split('|').forEach(v=>select.add(new Option(v)));
  select.selectedIndex=selected[i]||0;label.append(t(...row.slice(0,3)),select);form.append(label);
 });
 update();
}
form.onchange=update;form.onreset=()=>setTimeout(update,0);
picker.addEventListener('change',()=>{try{localStorage.setItem('grd-lang',picker.value)}catch{}render()});
render();
})();
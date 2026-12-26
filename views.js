document.getElementById('print-resume')?.addEventListener('click',()=>window.print());
(() => {
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  const page = location.pathname.replace(/^\//,'').replace(/\.html$/,'').replace(/\/$/,'') || 'home';
  if (!["home","resume","blog","case-studies","service-cicd","service-cloud","service-kubernetes","service-mobile","service-reliability","service-security","service-devops-consulting","service-azure-devops","service-aws-devops","service-gcp-devops","service-terraform","service-android-cicd","service-ios-cicd","service-play-store-submission","service-app-store-submission","service-app-rejection-fix","service-ai-devops","service-startup-devops","service-freelance-devops"].includes(page)) return;
  // Only send enumerated labels. Never transmit the referral URL or query.
  const providers = {
  "chatgpt": [
    "chatgpt.com",
    "chat.openai.com"
  ],
  "claude": [
    "claude.ai",
    "claude.com"
  ],
  "gemini": [
    "gemini.google.com"
  ],
  "perplexity": [
    "perplexity.ai"
  ],
  "copilot": [
    "copilot.microsoft.com"
  ],
  "grok": [
    "grok.com"
  ],
  "deepseek": [
    "chat.deepseek.com"
  ],
  "google": [
    "google.com",
    "google.co.in",
    "google.in",
    "google.co.uk"
  ],
  "bing": [
    "bing.com"
  ],
  "duckduckgo": [
    "duckduckgo.com"
  ],
  "yahoo": [
    "search.yahoo.com"
  ],
  "linkedin": [
    "linkedin.com",
    "lnkd.in"
  ],
  "github": [
    "github.com"
  ],
  "email": []
};
  function classify(host) {
    return Object.keys(providers).find(key =>
      providers[key].some(domain => host === domain || host.endsWith('.'+domain)));
  }
  let host = '';
  try { host = new URL(document.referrer).hostname; } catch {}
  const tag = (new URLSearchParams(location.search).get('utm_source')||'').trim().toLowerCase();
  const campaign = Object.hasOwn(providers,tag) ? tag : classify(tag);
  let source = campaign || (!host ? 'direct' : host === location.hostname ? 'internal' : classify(host) || 'referral');
  // Keep the external source across same-tab navigation for up to 30 minutes.
  try {
    const key = 'grd-ref';
    if (source === 'internal') {
      const [prior,expiry] = (sessionStorage.getItem(key)||'').split(':');
      if (Number(expiry)>Date.now() && (Object.hasOwn(providers,prior)||['direct','referral'].includes(prior))) source=prior;
    } else sessionStorage.setItem(key,source+':'+(Date.now()+1800000));
  } catch {}
  const sent = new Set();
  function track(event) {
    if (sent.has(event)) return;
    sent.add(event);
    fetch('/api/views',{method:'POST',headers:{'X-Page':page,'X-Source':source,'X-Event':event},
      credentials:'omit',mode:'same-origin',referrerPolicy:'origin',keepalive:true}).catch(()=>{});
  }
  track('view');
  if (page !== 'home') return;
  document.addEventListener('click', e => {
    if(e.target.closest?.('#booking-link')) track('calendar');
  },true);
  document.addEventListener('lead-saved',e=>{
    track('enquiry');
    if(e.detail?.kind==='freelance') track('project');
  });
})();

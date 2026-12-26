document.getElementById('print-resume')?.addEventListener('click',()=>window.print());
(() => {
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  const page = location.pathname.startsWith('/resume') ? 'resume' :
    location.pathname.startsWith('/blog') ? 'blog' : 'home';
  let host = '';
  try { host = new URL(document.referrer).hostname; } catch {}
  const campaign = new URLSearchParams(location.search).get('utm_source')?.toLowerCase();
  const source = ['linkedin','google','github','email'].includes(campaign) ? campaign :
    !host ? 'direct' : host === location.hostname ? 'internal' :
    /(^|\.)linkedin\.com$/.test(host) || host==='lnkd.in' ? 'linkedin' :
    /(^|\.)github\.com$/.test(host) ? 'github' :
    /(^|\.)(google\.(com|co\.in|in)|bing\.com|duckduckgo\.com)$/.test(host) ? 'search' : 'referral';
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
  document.addEventListener('lead-saved',()=>track('enquiry'));
})();

if(navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl)
 fetch('/api/views',{method:'POST',headers:{'X-Page':location.pathname.startsWith('/resume')?'resume':'home'},credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{});

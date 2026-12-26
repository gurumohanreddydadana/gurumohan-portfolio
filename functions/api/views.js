export async function onRequestPost({request,env}){
 // Some browser clients omit Fetch Metadata. Require the exact origin in all
 // cases and the full custom event headers when metadata is unavailable.
 const site=request.headers.get('Sec-Fetch-Site');
 const sameOrigin=request.headers.get('Origin')===new URL(request.url).origin;
 const allowed=site===null
   ? ['X-Page','X-Event','X-Source'].every(key=>request.headers.get(key)?.trim())
   : site==='same-origin';
 if(!sameOrigin||!allowed)return new Response(null,{status:403});
 const page=request.headers.get('X-Page');
 const source=request.headers.get('X-Source')||'direct';
 const event=request.headers.get('X-Event')||'view';
 if(!['direct','internal','google','github','linkedin','email','search','referral'].includes(source) ||
    !['home','resume','blog'].includes(page) ||
    !(event==='view'||(page==='home'&&['calendar','enquiry'].includes(event))))return new Response(null,{status:400});
 await env.DB.prepare("CREATE TABLE IF NOT EXISTS grd_views(day TEXT,page TEXT,hits INTEGER,PRIMARY KEY(day,page))").run();
 await env.DB.prepare("INSERT INTO grd_views VALUES(date('now'),?,1) ON CONFLICT(day,page) DO UPDATE SET hits=hits+1").bind(page+':'+source+':'+event).run();
 return new Response(null,{status:204});
}

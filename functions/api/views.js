export async function onRequestPost({request,env}){
 if(request.headers.get('Origin')!==new URL(request.url).origin||request.headers.get('Sec-Fetch-Site')!=='same-origin')return new Response(null,{status:403});
 const page=request.headers.get('X-Page');
 if(!['home','resume'].includes(page))return new Response(null,{status:400});
 await env.DB.prepare("CREATE TABLE IF NOT EXISTS grd_views(day TEXT,page TEXT,hits INTEGER,PRIMARY KEY(day,page))").run();
 await env.DB.prepare("INSERT INTO grd_views VALUES(date('now'),?,1) ON CONFLICT(day,page) DO UPDATE SET hits=hits+1").bind(page).run();
 return new Response(null,{status:204});
}

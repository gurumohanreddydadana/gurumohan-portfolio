export async function onRequest({request,env}) {
 const out=(x,status=200)=>Response.json(x,{status,headers:{'Cache-Control':'no-store'}});
 if(!env.ADMIN_TOKEN?.trim() || env.ADMIN_TOKEN.trim()!==env.ADMIN_TOKEN) return out({error:'admin_config'},503);
 const header=request.headers.get('Authorization');
 if(!header)return out({error:'missing_authorization'},401);
 const match=/^Bearer +([^\s]+)$/i.exec(header);
 if(!match)return out({error:'invalid_bearer_format'},401);
 if(match[1]!==env.ADMIN_TOKEN)return out({error:'token_mismatch'},401);
 if(request.method==='GET' && new URL(request.url).searchParams.has('views')){try{return out((await env.DB.prepare("SELECT day,page,hits FROM grd_views WHERE day >= date('now','-29 days') ORDER BY day DESC").all()).results)}catch{return out([],503)}}
 if(request.method==='GET') return out((await env.DB.prepare('SELECT * FROM leads ORDER BY created_at DESC LIMIT 500').all()).results);
 if(request.method!=='POST')return out({error:'Method not allowed'},405);
 try {const b=await request.json(); if(!['pending','confirmed','closed'].includes(b.status)||typeof b.id!=='string')return out({error:'Invalid update'},400);
 if(b.status==='confirmed'){const row=await env.DB.prepare('SELECT kind,preferred_time FROM leads WHERE id=?').bind(b.id).first();if(!row||row.kind!=='interview'||!Number.isFinite(Date.parse(row.preferred_time))||Date.parse(row.preferred_time)<=Date.now())return out({error:'Only future interview requests can be confirmed'},400);}
 await env.DB.prepare('UPDATE leads SET status=? WHERE id=?').bind(b.status,b.id).run();return out({ok:true});}catch{return out({error:'Update failed'},400);}
}

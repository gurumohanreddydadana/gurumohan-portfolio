export async function onRequestGet({request,env}) {
 const headers={'Cache-Control':'private, no-store'};
 const key=env.LEAD_SYNC_KEY;
 if(!key || key.length<32 || key===env.ADMIN_TOKEN || request.headers.get('Authorization')!=='Bearer '+key)
   return Response.json({error:'Unauthorized'},{status:401,headers});
 const after=new URL(request.url).searchParams.get('after')||'';
 const {results}=await env.DB.prepare('SELECT id,created_at,kind,name,email,company,details,status,preferred_time,timezone FROM leads WHERE id > ? ORDER BY id LIMIT 200').bind(after).all();
 return Response.json(results,{headers});
}

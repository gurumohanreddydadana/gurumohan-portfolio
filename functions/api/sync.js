export async function onRequestGet({request,env}) {
 const headers={'Cache-Control':'private, no-store'};
 const key=env.LEAD_SYNC_KEY;
 const authorization=request.headers.get('Authorization');
 const reason=!key?'missing_secret':key.length<32?'short_secret':key===env.ADMIN_TOKEN?'shared_admin_secret':!authorization?'missing_header':authorization!=='Bearer '+key?'token_mismatch':null;
 if(reason){
   console.warn('lead_sync_auth_failed',{reason});
   return Response.json({error:'Unauthorized'},{status:401,headers});
 }
 const after=new URL(request.url).searchParams.get('after')||'';
 const {results}=await env.DB.prepare('SELECT id,created_at,kind,name,email,company,details,status,preferred_time,timezone FROM leads WHERE id > ? ORDER BY id LIMIT 200').bind(after).all();
 return Response.json(results,{headers});
}

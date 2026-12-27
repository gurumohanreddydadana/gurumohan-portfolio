// Serve only the browser simulation on the clinic hostname.
export async function onRequest({request,env,next}){
 const url=new URL(request.url);
 if(url.hostname!=='dental.grdlabs.in')return next();
 const paths=new Map([['/','/dental'],['/dental.css','/dental.css'],['/dental.js','/dental.js']]);
 if(!paths.has(url.pathname))return new Response('Not found',{status:404});
 if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
 const asset=await env.ASSETS.fetch(new URL(paths.get(url.pathname),url.origin).href,{method:request.method});
 const response=new Response(asset.body,asset);
 response.headers.set('Content-Security-Policy',"default-src 'none'; script-src 'self'; style-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");
 response.headers.set('Referrer-Policy','no-referrer');
 response.headers.set('X-Content-Type-Options','nosniff');
 return response;
}

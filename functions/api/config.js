export function onRequestGet({env}) {return Response.json({siteKey:env.TURNSTILE_SITE_KEY||'',bookingUrl:env.BOOKING_URL||''},{headers:{'Cache-Control':'no-store'}});}

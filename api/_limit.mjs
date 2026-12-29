// Best-effort cap on AI requests per visitor and per hour (kept in memory by each server instance), so one person or a
// script cannot use up the AI credit. The per-visitor numbers are generous because a whole campus can share one address.
const HOUR=3600e3,CAPS={plan:[60,300],week:[60,300],chat:[120,600],vision:[30,150],feedback:[6,100],count:[300,6000]};
export const LIMIT_TEXT='You have used the AI a lot in the past hour. Please try again a little later.';
export function overLimit(request,kind){
  if(!process.env.VERCEL)return false;
  const [mine,all]=CAPS[kind],now=Date.now(),store=globalThis.__aiHits=globalThis.__aiHits||new Map();
  const ip=(request.headers.get('x-forwarded-for')||'anon').split(',')[0].trim(),hits=(store.get(kind)||[]).filter(h=>now-h.t<HOUR);
  const over=hits.length>=all||hits.filter(h=>h.ip===ip).length>=mine;
  if(!over)hits.push({t:now,ip});store.set(kind,hits);return over;
}

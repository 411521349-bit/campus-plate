import {accountsOn,redis,readSession,fromHere,reply} from './_store.mjs';
// Keeps a signed-in student's saved things the same on every device.
// The page sends only what changed: up=[[key,item]], del=[key], rev=the version it last saw.
// It gets everything back only when another device changed something in between. Keys: m: menu, w: weekly plan or fridge ideas, f: favorite, a: food to avoid.
export const MAX={m:100,w:30,f:60,a:30};const MAX_ITEM=150000,MAX_BODY=2000000;
const okKey=k=>typeof k==='string'&&k.length<=240&&/^[mwfa]:./.test(k);
export default {async fetch(request){
  if(request.method!=='POST')return reply({error:'Method not allowed.'},405);
  if(!accountsOn()||!fromHere(request))return reply({error:'Not allowed.'},403);
  let b;try{const t=await request.text();if(t.length>MAX_BODY)return reply({error:'too big'},413);b=JSON.parse(t)}catch{return reply({error:'Invalid request.'},400)}
  try{
    const s=await readSession(request);if(!s)return reply({error:'signin'},401);
    const user='cp:user:'+s.uid,items='cp:items:'+s.uid,seen=Number(b.rev)||0,refused=[];
    const del=(Array.isArray(b.del)?b.del:[]).filter(okKey).slice(0,300);let up=[];
    for(const p of (Array.isArray(b.up)?b.up:[]).slice(0,300)){
      if(!Array.isArray(p)||!okKey(p[0])||!p[1]||typeof p[1]!=='object'||Array.isArray(p[1]))continue;
      const v=JSON.stringify(p[1]);if(v.length>MAX_ITEM)refused.push(p[0]);else up.push([p[0],v]);
    }
    if(up.length){const have=new Set((await redis(['HKEYS',items]))[0]||[]),n={m:0,w:0,f:0,a:0};del.forEach(k=>have.delete(k));have.forEach(k=>n[k[0]]++);
      up=up.filter(([k])=>{if(have.has(k))return true;if(n[k[0]]>=MAX[k[0]]){refused.push(k);return false}have.add(k);n[k[0]]++;return true})}
    let rev=null;
    if(up.length||del.length){const c=[];if(up.length)c.push(['HSET',items,...up.flat()]);if(del.length)c.push(['HDEL',items,...del]);c.push(['EXPIRE',items,31536000],['HINCRBY',user,'rev',1]);rev=Number((await redis(...c)).pop());
      if(rev===seen+1)return reply({rev,refused},200,s.setCookie)}
    else{rev=Number((await redis(['HGET',user,'rev']))[0])||0;if(rev===seen)return reply({rev,refused},200,s.setCookie)}
    const [r,all]=await redis(['HGET',user,'rev'],['HGETALL',items]),out={};
    const flat=Array.isArray(all)?all:Object.entries(all||{}).flat();for(let i=0;i<flat.length;i+=2)try{out[flat[i]]=JSON.parse(flat[i+1])}catch{}
    return reply({rev:Number(r)||0,refused,items:out},200,s.setCookie);
  }catch(e){console.error('sync',String(e.message||e).slice(0,160));return reply({error:'store'},503)}
}};

// POST /api/reprice -> shopping list and price basis for meals whose ingredient items are already known (no AI call).
import {regionById,repriceLists,cleanHave} from './_ingredients.mjs';
const json=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
export default {async fetch(request){
  if(request.method!=='POST')return json({error:'Method not allowed.'},405);
  const origin=request.headers.get('origin');
  if(!origin||origin!==new URL(request.url).origin)return json({error:'Invalid request origin.'},403);
  if(Number(request.headers.get('content-length')||0)>20000)return json({error:'Input is too long.'},413);
  let form;try{const text=await request.text();if(text.length>20000)return json({error:'Input is too long.'},413);form=JSON.parse(text);}catch{return json({error:'Invalid request.'},400);}
  const out=repriceLists(form?.lists,{region:regionById(String(form?.region||'').slice(0,40)),have:cleanHave(form?.have),buys:form?.buys});
  if(!out)return json({error:'Invalid request.'},400);
  return json(out);
}};

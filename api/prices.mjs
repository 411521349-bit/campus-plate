import {PRICES,PRICE_GAPS} from './_prices.mjs';
export default {async fetch(request){
  if(request.method!=='GET')return new Response(JSON.stringify({error:'Method not allowed.'}),{status:405,headers:{'content-type':'application/json; charset=utf-8'}});
  return new Response(JSON.stringify({prices:PRICES,gaps:PRICE_GAPS}),{status:200,headers:{'content-type':'application/json; charset=utf-8','cache-control':'public, max-age=3600','x-content-type-options':'nosniff'}});
}};

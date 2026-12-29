import {INGREDIENTS,PRICE_DATE,LIVE_DATE,RETAIL_MONTH} from './_ingredients.mjs';
import {READY,READY_DATE} from './_ready.mjs';
import {LIVE} from './_live_prices.mjs';
// Read-only list of the ingredient prices the server uses, so students can see where every price comes from.
export default {async fetch(request){
  const head={'content-type':'application/json; charset=utf-8','x-content-type-options':'nosniff'};
  if(request.method!=='GET')return new Response(JSON.stringify({error:'Method not allowed.'}),{status:405,headers:head});
  const items=INGREDIENTS.map(({id,en,zh,cat,pack,liq,pack_price,unit_price,status,store,date,product,promo,market,shelf_price})=>({id,en,zh,cat,pack,liq:!!liq,pack_price,unit_price,status,store,date,product,promo:!!promo,market:market||null,shelf_price:shelf_price||null}));
  return new Response(JSON.stringify({checked:PRICE_DATE,market_checked:LIVE_DATE,retail_month:RETAIL_MONTH,items,ready_checked:LIVE.ready?.checked||READY_DATE,ready:READY.map(({id,en,zh,store,price,price_max,source})=>({id,en,zh,store,price,price_max:price_max||null,source}))}),{status:200,headers:{...head,'cache-control':'public, max-age=3600'}});
}};

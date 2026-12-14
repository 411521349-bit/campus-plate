import {PRICES,PRICE_GAPS} from './_prices.mjs';

const REGIONAL_PRICE_SOURCE = {
  name: 'Taiwan National Development Council Price Information Platform',
  url: 'https://price.ndc.gov.tw/p/zh_tw/price_list/077db183-3085-41c8-a371-cfe7791ad4c7',
  coverage: 'Retail transaction price ranges sampled from hypermarkets and convenience stores, grouped into North, Central, South and East regions.',
  update: 'Weekly',
  limitation: 'Prices vary by branch, product specification and promotions. The current Campus Plate reference table is not yet synchronized with this live regional dataset.'
};

export default {async fetch(request){
  if(request.method!=='GET')return new Response(JSON.stringify({error:'Method not allowed.'}),{status:405,headers:{'content-type':'application/json; charset=utf-8'}});
  const url=new URL(request.url);
  const location=(url.searchParams.get('location')||'Hualien County').slice(0,60);
  return new Response(JSON.stringify({
    prices:PRICES,
    gaps:PRICE_GAPS,
    location,
    regionalPricing:{status:'not_yet_live',message:'Location is collected for meal planning, but verified city-level retail prices are not yet connected. Do not interpret estimates as 80–90% accurate.',source:REGIONAL_PRICE_SOURCE}
  }),{status:200,headers:{'content-type':'application/json; charset=utf-8','cache-control':'public, max-age=3600','x-content-type-options':'nosniff'}});
}};
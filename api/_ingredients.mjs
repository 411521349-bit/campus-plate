// Ingredient price table for Campus Plate (Taiwan).
// status "verified": checked on the date shown from a live PX Mart or Carrefour listing (user-supplied sheet).
// status "estimate": a placeholder estimate until a real listing is entered. Replace pack_price (and unit_price) and set status to "verified".
// unit_price is NT$ per kg (solids) or per litre (liquids). pack is the package size in g or ml.
export const PRICE_DATE='2026-12-14';
export const INGREDIENTS=[
  {"id":"chicken_breast","en":"Chicken breast","zh":"雞胸肉","cat":"Meat","pack":300.0,"liq":false,"pack_price":90.0,"unit_price":300.0,"status":"verified","store":"Carrefour","date":"2026-12-14","product":"產銷履歷全氣冷雞冷藏雞胸肉 (貼體)"},
  {"id":"cabbage","en":"Cabbage","zh":"高麗菜","cat":"Vegetables","pack":1000.0,"liq":false,"pack_price":55.0,"unit_price":55.0,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"甘藍 (高麗菜)"},
  {"id":"soy_milk","en":"Soy milk","zh":"豆漿","cat":"Dairy & Eggs","pack":1857.0,"liq":true,"pack_price":62.0,"unit_price":33.4,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"大醇豆無加糖豆漿"},
  {"id":"tofu","en":"Tofu","zh":"豆腐","cat":"Dairy & Eggs","pack":300.0,"liq":false,"pack_price":34.0,"unit_price":113.3,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"中華雞蛋豆腐"},
  {"id":"noodles_egg","en":"Noodles","zh":"麵條","cat":"Staples","pack":300.0,"liq":false,"pack_price":34.0,"unit_price":113.3,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"好勁道月見雞蛋麵"},
  {"id":"noodles_thin","en":"Noodles","zh":"麵條","cat":"Staples","pack":1200.0,"liq":false,"pack_price":125.0,"unit_price":104.2,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"譽方媽媽 關廟細麵"},
  {"id":"eggs_premium","en":"Eggs","zh":"雞蛋","cat":"Dairy & Eggs","pack":320.0,"liq":false,"pack_price":75.0,"unit_price":234.4,"status":"verified","store":"Carrefour","date":"2026-12-14","product":"非籠飼動福蛋 (紅殼雞蛋)"},
  {"id":"chicken_thigh","en":"Chicken thigh","zh":"雞腿肉","cat":"Meat","pack":350.0,"liq":false,"pack_price":91,"unit_price":260,"status":"estimate","store":"PX Mart","date":null,"product":"去骨雞腿排"},
  {"id":"chicken_wings","en":"Chicken wings","zh":"雞翅","cat":"Meat","pack":400.0,"liq":false,"pack_price":76,"unit_price":190,"status":"estimate","store":"PX Mart","date":null,"product":"國產三節翅"},
  {"id":"pork_loin","en":"Pork loin","zh":"豬里肌肉","cat":"Meat","pack":300.0,"liq":false,"pack_price":99,"unit_price":330,"status":"estimate","store":"PX Mart","date":null,"product":"國產豬里肌肉片"},
  {"id":"pork_belly","en":"Pork belly","zh":"豬五花肉","cat":"Meat","pack":300.0,"liq":false,"pack_price":108,"unit_price":360,"status":"estimate","store":"PX Mart","date":null,"product":"國產豬五花肉片"},
  {"id":"ground_pork","en":"Ground pork","zh":"豬絞肉","cat":"Meat","pack":350,"liq":false,"pack_price":105,"unit_price":300.0,"promo":true,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"豬瘦絞肉約350g/盒"},
  {"id":"beef","en":"Beef","zh":"牛肉","cat":"Meat","pack":300.0,"liq":false,"pack_price":156,"unit_price":520,"status":"estimate","store":"Carrefour","date":null,"product":"澳洲/美國牛梅花肉片"},
  {"id":"ground_beef","en":"Ground beef","zh":"牛絞肉","cat":"Meat","pack":300.0,"liq":false,"pack_price":144,"unit_price":480,"status":"estimate","store":"Carrefour","date":null,"product":"進口牛絞肉"},
  {"id":"salmon","en":"Salmon","zh":"鮭魚","cat":"Seafood","pack":250.0,"liq":false,"pack_price":215,"unit_price":860,"status":"estimate","store":"PX Mart","date":null,"product":"挪威鮭魚輪切"},
  {"id":"shrimp","en":"Shrimp","zh":"蝦仁","cat":"Seafood","pack":250.0,"liq":false,"pack_price":108,"unit_price":430,"status":"estimate","store":"PX Mart","date":null,"product":"冷凍白蝦仁"},
  {"id":"fish_fillet","en":"Fish fillet","zh":"魚片","cat":"Seafood","pack":300.0,"liq":false,"pack_price":96,"unit_price":320,"status":"estimate","store":"PX Mart","date":null,"product":"台灣鯛魚背肉/魚片"},
  {"id":"broccoli","en":"Broccoli","zh":"花椰菜","cat":"Vegetables","pack":250.0,"liq":false,"pack_price":30,"unit_price":120,"status":"estimate","store":"PX Mart","date":null,"product":"青花菜"},
  {"id":"carrot","en":"Carrot","zh":"紅蘿蔔","cat":"Vegetables","pack":600.0,"liq":false,"pack_price":24,"unit_price":40,"status":"estimate","store":"PX Mart","date":null,"product":"履歷紅蘿蔔"},
  {"id":"tomato","en":"Tomato","zh":"番茄","cat":"Vegetables","pack":500.0,"liq":false,"pack_price":38,"unit_price":75,"status":"estimate","store":"PX Mart","date":null,"product":"牛番茄"},
  {"id":"potato","en":"Potato","zh":"馬鈴薯","cat":"Vegetables","pack":600.0,"liq":false,"pack_price":33,"unit_price":55,"status":"estimate","store":"PX Mart","date":null,"product":"馬鈴薯"},
  {"id":"onion","en":"Onion","zh":"洋蔥","cat":"Vegetables","pack":500,"liq":false,"pack_price":39,"unit_price":78.0,"promo":true,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"日本北海道洋蔥約500g"},
  {"id":"spinach","en":"Spinach","zh":"菠菜","cat":"Vegetables","pack":250.0,"liq":false,"pack_price":30,"unit_price":120,"status":"estimate","store":"PX Mart","date":null,"product":"有機/履歷菠菜"},
  {"id":"cucumber","en":"Cucumber","zh":"小黃瓜","cat":"Vegetables","pack":350.0,"liq":false,"pack_price":21,"unit_price":60,"status":"estimate","store":"PX Mart","date":null,"product":"小黃瓜"},
  {"id":"mushroom","en":"Mushroom","zh":"香菇","cat":"Vegetables","pack":200,"liq":false,"pack_price":58,"unit_price":290.0,"promo":true,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"鮮香菇約200g"},
  {"id":"sweet_potato","en":"Sweet potato","zh":"地瓜","cat":"Vegetables","pack":600.0,"liq":false,"pack_price":30,"unit_price":50,"status":"estimate","store":"PX Mart","date":null,"product":"台農57號黃地瓜"},
  {"id":"banana","en":"Banana","zh":"香蕉","cat":"Fruits","pack":500.0,"liq":false,"pack_price":70,"unit_price":140,"status":"estimate","store":"PX Mart","date":null,"product":"台灣香蕉"},
  {"id":"apple","en":"Apple","zh":"蘋果","cat":"Fruits","pack":600.0,"liq":false,"pack_price":72,"unit_price":120,"status":"estimate","store":"PX Mart","date":null,"product":"富士蘋果"},
  {"id":"white_rice","en":"White rice","zh":"白米","cat":"Staples","pack":2200,"liq":false,"pack_price":299,"unit_price":135.9,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"天生好米履歷鷺巡一等白米2.2kg"},
  {"id":"brown_rice","en":"Brown rice","zh":"糙米","cat":"Staples","pack":2000.0,"liq":false,"pack_price":140,"unit_price":70,"status":"estimate","store":"PX Mart","date":null,"product":"台灣糙米 2kg"},
  {"id":"pasta","en":"Pasta","zh":"義大利麵","cat":"Staples","pack":500.0,"liq":false,"pack_price":35,"unit_price":70,"status":"estimate","store":"Carrefour","date":null,"product":"百味來直麵 500g"},
  {"id":"oats","en":"Oats","zh":"燕麥","cat":"Staples","pack":800.0,"liq":false,"pack_price":100,"unit_price":125,"status":"estimate","store":"PX Mart","date":null,"product":"桂格大燕麥片 800g"},
  {"id":"bread","en":"Bread","zh":"吐司","cat":"Staples","pack":850,"liq":false,"pack_price":45,"unit_price":52.9,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"白吐司（條） 850g"},
  {"id":"milk","en":"Milk","zh":"牛奶","cat":"Dairy & Eggs","pack":936,"liq":true,"pack_price":89,"unit_price":95.1,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"萬丹酪農戶限定鮮乳936ml"},
  {"id":"greek_yogurt","en":"Greek yogurt","zh":"希臘優格","cat":"Dairy & Eggs","pack":400.0,"liq":false,"pack_price":68,"unit_price":170,"status":"estimate","store":"PX Mart","date":null,"product":"質立/福樂希臘式優格"},
  {"id":"cooking_oil","en":"Cooking oil","zh":"食用油","cat":"Other","pack":1000.0,"liq":true,"pack_price":100,"unit_price":100,"status":"estimate","store":"PX Mart","date":null,"product":"得意的一天葵花油 1L"},
  {"id":"olive_oil","en":"Olive oil","zh":"橄欖油","cat":"Other","pack":500.0,"liq":true,"pack_price":280,"unit_price":560,"status":"estimate","store":"Carrefour","date":null,"product":"奧利塔特級初榨橄欖油 500ml"},
  {"id":"soy_sauce","en":"Soy sauce","zh":"醬油","cat":"Other","pack":500.0,"liq":true,"pack_price":55,"unit_price":110,"status":"estimate","store":"PX Mart","date":null,"product":"金蘭/龜甲萬醬油 500ml"},
  {"id":"garlic","en":"Garlic","zh":"大蒜","cat":"Other","pack":300.0,"liq":false,"pack_price":60,"unit_price":200,"status":"estimate","store":"PX Mart","date":null,"product":"雲林蒜頭 300g"},
  {"id":"ginger","en":"Ginger","zh":"薑","cat":"Other","pack":250.0,"liq":false,"pack_price":40,"unit_price":160,"status":"estimate","store":"PX Mart","date":null,"product":"老薑/嫩薑 250g"},
  {"id":"eggs","en":"Eggs","zh":"雞蛋","cat":"Dairy & Eggs","pack":630,"liq":false,"pack_price":104,"unit_price":165.1,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"味全木崗高品質雞蛋 10入"}
];
const BY=new Map(INGREDIENTS.map(i=>[i.id,i]));
const KIND={Meat:'protein',Seafood:'protein','Dairy & Eggs':'protein',Vegetables:'vegetables',Fruits:'vegetables',Staples:'staple'};
const SHOP={protein:'protein',vegetables:'vegetables',staple:'staples',other:'other'};
// Region = county or city. PX Mart shelf prices are the same nationwide, so factor is 1 until sampled regional data is added.
// factor multiplies every unit price for that region. Branches are only filled where a list was supplied.
// Big chains by county (from the supplied Chain_County_Coverage sheet); only chains that exist there are listed.
const CHAINS={"taipei": ["Costco 好市多: Neihu, Beitou","RT-Mart 大潤發: Zhonglun, Neihu","Simple Mart 美廉社: many branches"],"new_taipei": ["Costco 好市多: Zhonghe, Xizhi, Xinzhuang","RT-Mart 大潤發: Tuchen, Zhonghe, Bitan, Danfeng, Linkou","Simple Mart 美廉社: many branches"],"taoyuan": ["Costco 好市多: Nankan, Zhongli","RT-Mart 大潤發: Bade, Pingzhen, Zhongli","Simple Mart 美廉社: many branches"],"hsinchu_city": ["Costco 好市多: Hsinchu","RT-Mart 大潤發: Zhongxiao, Nanliao","Simple Mart 美廉社: many branches"],"hsinchu_county": ["RT-Mart 大潤發: Zhubei","Simple Mart 美廉社: many branches"],"miaoli": ["RT-Mart 大潤發: Toufen","Simple Mart 美廉社: many branches"],"taichung": ["Costco 好市多: Nantun, Beitun","RT-Mart 大潤發: Zhongming, Fengyuan","Simple Mart 美廉社: many branches"],"changhua": ["RT-Mart 大潤發: Yuanlin","Simple Mart 美廉社: many branches"],"nantou": ["RT-Mart 大潤發: Caotun","Simple Mart 美廉社: many branches"],"yunlin": ["RT-Mart 大潤發: Dounan","Simple Mart 美廉社: many branches"],"chiayi_city": ["Costco 好市多: Chiayi","RT-Mart 大潤發: Chiayi","Simple Mart 美廉社: many branches"],"chiayi_county": ["Simple Mart 美廉社: many branches"],"tainan": ["Costco 好市多: North District","RT-Mart 大潤發: Tainan, Jiali","Simple Mart 美廉社: many branches"],"kaohsiung": ["Costco 好市多: Qianzhen, Gushan","RT-Mart 大潤發: Fengshan","Simple Mart 美廉社: many branches"],"pingtung": ["Simple Mart 美廉社: many branches"],"keelung": ["Simple Mart 美廉社: many branches"],"yilan": ["Simple Mart 美廉社: many branches"],"hualien": ["Simple Mart 美廉社: Hualien City, Ji'an"],"taitung": ["RT-Mart 大潤發: Taitung","Simple Mart 美廉社: Taitung City"],"penghu": ["Simple Mart 美廉社: Magong"],"kinmen": [],"lienchiang": []};
const mk=(id,en,zh,branches=[],factor=1)=>({id,en,zh,factor,nearby:[...branches,...(CHAINS[id]||[])]});
export const REGIONS=[
  mk('keelung','Keelung City','基隆市'),mk('taipei','Taipei City','臺北市'),mk('new_taipei','New Taipei City','新北市'),mk('taoyuan','Taoyuan City','桃園市'),
  mk('hsinchu_city','Hsinchu City','新竹市'),mk('hsinchu_county','Hsinchu County','新竹縣'),mk('miaoli','Miaoli County','苗栗縣'),mk('taichung','Taichung City','臺中市'),
  mk('changhua','Changhua County','彰化縣'),mk('nantou','Nantou County','南投縣'),mk('yunlin','Yunlin County','雲林縣'),mk('chiayi_city','Chiayi City','嘉義市'),
  mk('chiayi_county','Chiayi County','嘉義縣'),mk('tainan','Tainan City','臺南市'),mk('kaohsiung','Kaohsiung City','高雄市'),mk('pingtung','Pingtung County','屏東縣'),
  mk('yilan','Yilan County','宜蘭縣'),
  mk('hualien','Hualien County','花蓮縣',['PX Mart Guolian (花蓮國聯店)','PX Mart Zhongzheng (花蓮中正店)','PX Mart Meilun (花蓮美崙店)','PX Mart Linsen (花蓮林森店)','PX Mart Chongqing (花蓮重慶店)','PX Mart Jian (吉安店)','PX Mart Jianguo, near Tzu Chi University (花蓮建國店)','Carrefour Hualien (花蓮店)']),
  mk('taitung','Taitung County','臺東縣'),mk('penghu','Penghu County','澎湖縣'),mk('kinmen','Kinmen County','金門縣'),mk('lienchiang','Lienchiang County (Matsu)','連江縣')
];
export const regionById=id=>REGIONS.find(r=>r.id===String(id||'').toLowerCase().replace(/[^a-z_]/g,''))||null;
const unitLabel=i=>i.liq?'L':'kg';
export function catalogText(){return INGREDIENTS.map(i=>`${i.id}=${i.en} NT$${i.unit_price}/${unitLabel(i)}`).join('; ');}
const num=(v,lo,hi)=>{const n=Number(v);return Number.isFinite(n)?Math.min(hi,Math.max(lo,n)):null;};
// Normalise a list of items from the model: [{id,g}] or [{name,g,price_per_kg}]
export function cleanItems(list){
  if(!Array.isArray(list))return [];
  return list.slice(0,14).map(x=>{
    const g=num(x?.g,1,1500);if(!g)return null;
    const cat=BY.get(String(x?.id||''));
    if(cat)return {id:cat.id,g:Math.round(g)};
    const p=num(x?.price_per_kg,1,3000),name=String(x?.name||'').slice(0,40).trim();
    return name&&p?{name,g:Math.round(g),price_per_kg:Math.round(p)}:null;
  }).filter(Boolean);
}
const price=(it,f)=>{const c=BY.get(it.id);return (c?c.unit_price:it.price_per_kg)*f*it.g/1000;};
const kind=it=>{const c=BY.get(it.id);return c?(KIND[c.cat]||'other'):'other';};
const PANTRY=3; // NT$ per meal for oil, salt and seasoning
// Compute cost fields of one meal from its items. Returns true when items were usable.
function priceMeal(meal,f){
  const items=cleanItems(meal.items);
  if(!items.length)return false;
  const parts={protein:0,vegetables:0,staple:0,other:0};
  items.forEach(it=>{parts[kind(it)]+=price(it,f);});
  const total=Math.round(parts.protein+parts.vegetables+parts.staple+parts.other+PANTRY);
  meal.items=items;
  meal.approx_cost_twd=String(total);
  meal.component_costs={protein:String(Math.round(parts.protein)),vegetables:String(Math.round(parts.vegetables)),staple:String(Math.round(parts.staple+parts.other+PANTRY))};
  return true;
}
// Shopping list: add up the grams for every item. price_twd is the cost of the portion you use (so it matches the meal costs);
// packTotal is what the whole packs cost at the shelf.
function shoppingFrom(itemLists,f){
  const tot=new Map();
  itemLists.flat().forEach(it=>{const k=it.id||('x:'+it.name.toLowerCase());const o=tot.get(k)||{it,g:0};o.g+=it.g;tot.set(k,o);});
  let packTotal=0;
  const list=[...tot.values()].map(({it,g})=>{
    const c=BY.get(it.id),u=c?.liq?'ml':'g',used=Math.round(g);
    if(!c){const p=Math.max(1,Math.round(it.price_per_kg*f*g/1000));packTotal+=p;return {item:it.name,quantity:used+' g',category:'other',price_twd:String(p)};}
    const packs=Math.max(1,Math.ceil(g/c.pack-0.05)),size=c.pack>=1000?(c.pack/1000)+(c.liq?' L':' kg'):c.pack+' '+u;
    packTotal+=Math.round(c.pack_price*f*packs);
    return {item:c.en+' ('+c.zh+')',quantity:used+' '+u+' · '+(packs>1?packs+' × ':'')+'pack '+size,category:SHOP[KIND[c.cat]||'other'],price_twd:String(Math.max(1,Math.round(c.unit_price*f*g/1000)))};
  });
  return {list,packTotal};
}
function basis(lists,region,packTotal){
  const ids=new Set(lists.flat().map(i=>i.id||'x'));let ver=0,est=0,off=0;
  lists.flat().forEach(()=>{});ids.forEach(id=>{const c=BY.get(id);if(!c)off++;else if(c.status==='verified')ver++;else est++;});
  return {region:region?.id||'',region_en:region?.en||'Taiwan',store:'PX Mart / Carrefour',checked:PRICE_DATE,pack_total:packTotal,verified:ver,estimated:est,other:off,nearby:region?.nearby||[]};
}
// plan.mjs: {meals:[...], shopping:[...]}. keepItems: items of meals that stay (replace flow).
export function enrichPlan(plan,{region=null,keepItems=[]}={}){
  const f=region?.factor||1,lists=[];let ok=false;
  plan.meals.forEach(m=>{if(priceMeal(m,f)){ok=true;lists.push(m.items);}});
  if(!ok)return plan;
  cleanItems(keepItems).length&&lists.push(cleanItems(keepItems));
  const sh=shoppingFrom(lists,f);plan.shopping=sh.list;
  plan.price_basis=basis(lists,region,sh.packTotal);
  return plan;
}
// week.mjs: {days:[{meals:[...]}], shopping:[strings]}
export function enrichWeek(plan,{region=null}={}){
  const f=region?.factor||1,lists=[];let ok=false;
  plan.days.forEach(d=>d.meals.forEach(m=>{if(priceMeal(m,f)){ok=true;lists.push(m.items);}}));
  if(!ok)return plan;
  const sh=shoppingFrom(lists,f);plan.shopping=sh.list.map(s=>s.item+' · '+s.quantity+' · NT$'+s.price_twd);
  plan.price_basis=basis(lists,region,sh.packTotal);
  return plan;
}

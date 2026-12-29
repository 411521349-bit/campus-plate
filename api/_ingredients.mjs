import {cleanBuy,readyCost,readyList,readyNutrition,READY_BY,boughtName,mealChains,sideAt,withoutNames} from './_ready.mjs';
import {NAMES_VI_FR_ES} from './_names.mjs';
import {LIVE} from './_live_prices.mjs';
import {TFDA} from './_nutrition.mjs';
// Ingredient price table for Campus Plate (Taiwan).
// status "verified": checked on the date shown from a live PX Mart or Carrefour listing (user-supplied sheet).
// status "estimate": a placeholder estimate until a real listing is entered. Replace pack_price (and unit_price) and set status to "verified".
// unit_price is NT$ per kg (solids) or per litre (liquids). pack is the package size in g or ml.
export const PRICE_DATE='2026-12-14';
export const INGREDIENTS=[
  {"id":"chicken_breast","en":"Chicken breast","zh":"雞胸肉","cat":"Meat","pack":300.0,"liq":false,"pack_price":90.0,"unit_price":300.0,"status":"verified","store":"Carrefour","date":"2026-12-14","product":"產銷履歷全氣冷雞冷藏雞胸肉 (貼體)"},
  {"id":"cabbage","en":"Cabbage","zh":"高麗菜","cat":"Vegetables","pack":1000.0,"liq":false,"pack_price":55.0,"unit_price":55.0,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"甘藍 (高麗菜)"},
  {"id":"soy_milk","en":"Soy milk","zh":"豆漿","cat":"Dairy & Eggs","pack":1857.0,"liq":true,"pack_price":62.0,"unit_price":33.4,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"大醇豆無加糖豆漿"},
  {"id":"tofu","en":"Egg tofu","zh":"雞蛋豆腐","cat":"Dairy & Eggs","pack":300.0,"liq":false,"pack_price":34.0,"unit_price":113.3,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"中華雞蛋豆腐"},
  {"id":"firm_tofu","en":"Firm tofu","zh":"板豆腐","cat":"Dairy & Eggs","pack":300.0,"liq":false,"pack_price":21.0,"unit_price":70.0,"status":"estimate","store":"Carrefour","date":"2026-12-20","product":"義美板豆腐 (no egg; price from a shopper report, pack size assumed 300 g)"},
  {"id":"edamame","en":"Shelled edamame (frozen)","zh":"冷凍毛豆仁","cat":"Dairy & Eggs","pack":500,"liq":false,"pack_price":125,"unit_price":250.0,"status":"estimate","store":"online / Costco","date":"2026-10","product":"Frozen shelled edamame 500 g, about NT$125 (online prices Oct 2026: 台南新市區農會 毛豆仁 5×500 g NT$629 on momo, 亞細亞田園 2×1 kg NT$495; Costco NT$16.38 per 100 g in 5 kg boxes). Supermarket bags vary."},
  {"id":"lentils","en":"Red lentils (dry)","zh":"紅扁豆（小扁豆，乾）","cat":"Dairy & Eggs","pack":500,"liq":false,"pack_price":80,"unit_price":160.0,"status":"estimate","store":"online grain shops","date":"2026-12","product":"Dry red lentils 500 g, about NT$80 (全國食材廣場 紅扁豆 500 g NT$80, Dec 2026). Small grain-shop bags are often NT$45-85 per 500-600 g; organic brands cost NT$170-260 per 500 g. Supermarkets rarely stock them."},
  {"id":"noodles_egg","en":"Noodles","zh":"麵條","cat":"Staples","pack":300.0,"liq":false,"pack_price":34.0,"unit_price":113.3,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"好勁道月見雞蛋麵"},
  {"id":"noodles_thin","en":"Noodles","zh":"麵條","cat":"Staples","pack":1200.0,"liq":false,"pack_price":125.0,"unit_price":104.2,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"譽方媽媽 關廟細麵"},
  {"id":"eggs_premium","en":"Eggs","zh":"雞蛋","cat":"Dairy & Eggs","pack":320.0,"liq":false,"pack_price":75.0,"unit_price":234.4,"status":"verified","store":"Carrefour","date":"2026-12-14","product":"非籠飼動福蛋 (紅殼雞蛋)"},
  {"id":"chicken_thigh","en":"Chicken thigh","zh":"雞腿肉","cat":"Meat","pack":540,"liq":false,"pack_price":199,"unit_price":368.5,"status":"verified","store":"PX Mart","date":"2026-07","product":"國產去骨雞腿排 3入/540g"},
  {"id":"chicken_wings","en":"Chicken wings","zh":"雞翅","cat":"Meat","pack":300,"liq":false,"pack_price":125,"unit_price":416.7,"status":"verified","store":"Carrefour","date":"2026-12","product":"安心雞翅中300g(貼體)"},
  {"id":"pork_loin","en":"Pork loin","zh":"豬里肌肉","cat":"Meat","pack":300,"liq":false,"pack_price":128,"unit_price":426.7,"status":"verified","store":"PX Mart","date":"2026-12","product":"豬里肌火鍋/薄切肉片 (每100g 42.5元 x 3)"},
  {"id":"pork_belly","en":"Pork belly","zh":"豬五花肉","cat":"Meat","pack":300,"liq":false,"pack_price":144,"unit_price":480.0,"promo":true,"status":"verified","store":"PX Mart","date":"2026-12","product":"豬五花火鍋/薄切肉片 (每100g 48元 x 3)"},
  {"id":"ground_pork","en":"Ground pork","zh":"豬絞肉","cat":"Meat","pack":350,"liq":false,"pack_price":105,"unit_price":300.0,"promo":true,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"豬瘦絞肉約350g/盒"},
  {"id":"beef","en":"Beef","zh":"牛肉","cat":"Meat","pack":300,"liq":false,"pack_price":228,"unit_price":760.0,"status":"verified","store":"PX Mart","date":"2026-12","product":"冷藏澳洲穀飼牛梅花火鍋肉片 (原價每100g 76元 x 3)"},
  {"id":"ground_beef","en":"Ground beef","zh":"牛絞肉","cat":"Meat","pack":180,"liq":false,"pack_price":119,"unit_price":661.1,"status":"verified","store":"PX Mart","date":"2026-12","product":"澳洲穀飼牛絞肉 180g"},
  {"id":"salmon","en":"Salmon","zh":"鮭魚","cat":"Seafood","pack":450,"liq":false,"pack_price":349,"unit_price":775.6,"status":"verified","store":"Carrefour","date":"2026","product":"家樂福冷凍鮭魚切片 約450g"},
  {"id":"shrimp","en":"Shrimp","zh":"蝦仁","cat":"Seafood","pack":350,"liq":false,"pack_price":159,"unit_price":454.3,"status":"verified","store":"PX Mart","date":"2026","product":"嚴選鮮凍白蝦仁 350g"},
  {"id":"fish_fillet","en":"Fish fillet","zh":"魚片","cat":"Seafood","pack":300,"liq":false,"pack_price":119,"unit_price":396.7,"status":"verified","store":"PX Mart","date":"2026","product":"台灣鯛魚腹片(中) 300g"},
  {"id":"broccoli","en":"Broccoli","zh":"花椰菜","cat":"Vegetables","pack":220,"liq":false,"pack_price":49,"unit_price":222.7,"status":"verified","store":"PX Mart","date":"2026-12","product":"台灣青花菜 約220g/粒 (原價49)"},
  {"id":"carrot","en":"Carrot","zh":"紅蘿蔔","cat":"Vegetables","pack":600,"liq":false,"pack_price":45,"unit_price":75.0,"status":"news","store":"PX Mart","date":"2026-11","product":"台灣紅蘿蔔 約600g/包, regular price NT$45 (大全聯, NOWnews 2026-11-27); same as the September shelf price"},
  {"id":"tomato","en":"Tomato","zh":"番茄","cat":"Vegetables","pack":600,"liq":false,"pack_price":65,"unit_price":108.3,"promo":true,"status":"verified","store":"PX Mart","date":"2026-12","product":"台灣牛蕃茄 約600g/盒"},
  {"id":"potato","en":"Potato","zh":"馬鈴薯","cat":"Vegetables","pack":600,"liq":false,"pack_price":59,"unit_price":98.3,"status":"verified","store":"PX Mart","date":"2026-09","product":"馬鈴薯 約600g (原價59)"},
  {"id":"onion","en":"Onion","zh":"洋蔥","cat":"Vegetables","pack":500,"liq":false,"pack_price":39,"unit_price":78.0,"promo":true,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"日本北海道洋蔥約500g"},
  {"id":"spinach","en":"Spinach","zh":"菠菜","cat":"Vegetables","pack":250,"liq":false,"pack_price":58,"unit_price":232.0,"status":"verified","store":"PX Mart","date":"2026-12","product":"菠菜 約250g/包 (原價58)"},
  {"id":"cucumber","en":"Cucumber","zh":"小黃瓜","cat":"Vegetables","pack":300,"liq":false,"pack_price":42,"unit_price":140.0,"status":"verified","store":"PX Mart","date":"2026-11","product":"小黃瓜 300g"},
  {"id":"mushroom","en":"Mushroom","zh":"香菇","cat":"Vegetables","pack":200,"liq":false,"pack_price":58,"unit_price":290.0,"promo":true,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"鮮香菇約200g"},
  {"id":"bok_choy","en":"Bok choy","zh":"青江菜","cat":"Vegetables","pack":500,"liq":false,"pack_price":45,"unit_price":90.0,"status":"news","store":"PX Mart","date":"2026-11","product":"台灣青江菜 約500g/袋, regular price NT$45 (大全聯, NOWnews 2026-11-27); 小白菜 is the same price"},
  {"id":"lettuce","en":"Lettuce","zh":"萵苣","cat":"Vegetables","pack":500,"liq":false,"pack_price":65,"unit_price":130.0,"status":"news","store":"PX Mart","date":"2026-11","product":"台灣福山萵苣 約500g/包, regular price NT$65 (大全聯, NOWnews 2026-11-27)"},
  {"id":"daikon","en":"Daikon radish","zh":"白蘿蔔","cat":"Vegetables","pack":600,"liq":false,"pack_price":48,"unit_price":80.0,"status":"news","store":"PX Mart","date":"2026-11","product":"台灣白蘿蔔 約600g/條, regular price NT$48 (大全聯, NOWnews 2026-11-27)"},
  {"id":"loofah","en":"Loofah (sponge gourd)","zh":"絲瓜","cat":"Vegetables","pack":450,"liq":false,"pack_price":65,"unit_price":144.4,"status":"news","store":"PX Mart","date":"2026-11","product":"台灣絲瓜 約450g/條, regular price NT$65 (大全聯, NOWnews 2026-11-27)"},
  {"id":"enoki","en":"Enoki mushroom","zh":"金針菇","cat":"Vegetables","pack":200,"liq":false,"pack_price":16,"unit_price":80.0,"status":"news","store":"PX Mart","date":"2026-09","product":"金針菇 約200g/包, regular price NT$16 (全聯, NOWnews 2026-09-20)"},
  {"id":"king_oyster","en":"King oyster mushroom","zh":"杏鮑菇","cat":"Vegetables","pack":600,"liq":false,"pack_price":95,"unit_price":158.3,"status":"news","store":"PX Mart","date":"2026-11","product":"有機特選杏鮑菇 約600g/盒, regular price NT$95 (大全聯, NOWnews 2026-11-27)"},
  {"id":"pumpkin","en":"Pumpkin","zh":"南瓜","cat":"Vegetables","pack":1000,"liq":false,"pack_price":50,"unit_price":50.0,"status":"estimate","store":"PX Mart","date":"2026-12-20","product":"estimate: wholesale about NT$15/kg (當季好蔬果 via NOWnews); shop price assumed about NT$50/kg"},
  {"id":"sweet_potato","en":"Sweet potato","zh":"地瓜","cat":"Vegetables","pack":500,"liq":false,"pack_price":62,"unit_price":124.0,"status":"verified","store":"PX Mart","date":"2026-09","product":"早安地瓜 約500g/袋 (原價62)"},
  {"id":"banana","en":"Banana","zh":"香蕉","cat":"Fruits","pack":1000,"liq":false,"pack_price":79,"unit_price":79.0,"status":"verified","store":"PX Mart","date":"2026-10","product":"香蕉(產銷履歷) 1000g"},
  {"id":"apple","en":"Apple","zh":"蘋果","cat":"Fruits","pack":135,"liq":false,"pack_price":15,"unit_price":111.1,"status":"verified","store":"PX Mart","date":"2026-09","product":"紐西蘭PINK LADY蘋果 約135g/粒 (單粒15)"},
  {"id":"white_rice","en":"White rice","zh":"白米","cat":"Staples","pack":2200,"liq":false,"pack_price":299,"unit_price":135.9,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"天生好米履歷鷺巡一等白米2.2kg"},
  {"id":"brown_rice","en":"Brown rice","zh":"糙米","cat":"Staples","pack":2000,"liq":false,"pack_price":199,"unit_price":99.5,"status":"verified","store":"PX Mart","date":"2026","product":"皇家穀堡花東鮮切胚芽糙米 2kg (原價199)"},
  {"id":"pasta","en":"Pasta","zh":"義大利麵","cat":"Staples","pack":500,"liq":false,"pack_price":108,"unit_price":216.0,"status":"verified","store":"PX Mart","date":"2026","product":"百味來義大利直麵N.5 500g"},
  {"id":"oats","en":"Oats","zh":"燕麥","cat":"Staples","pack":800,"liq":false,"pack_price":149,"unit_price":186.2,"status":"verified","store":"PX Mart","date":"2026-11","product":"桂格原味大燕麥片 800g (原價149)"},
  {"id":"bread","en":"Bread","zh":"吐司","cat":"Staples","pack":850,"liq":false,"pack_price":45,"unit_price":52.9,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"白吐司（條） 850g"},
  {"id":"milk","en":"Milk","zh":"牛奶","cat":"Dairy & Eggs","pack":936,"liq":true,"pack_price":89,"unit_price":95.1,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"萬丹酪農戶限定鮮乳936ml"},
  {"id":"greek_yogurt","en":"Greek yogurt","zh":"希臘優格","cat":"Dairy & Eggs","pack":400,"liq":false,"pack_price":84,"unit_price":210.0,"status":"verified","store":"PX Mart","date":"2026-10","product":"質立蛋白PLUS希臘式優格 400g"},
  {"id":"cooking_oil","en":"Cooking oil","zh":"食用油","cat":"Other","pack":1000,"liq":true,"pack_price":135,"unit_price":135.0,"status":"verified","store":"PX Mart","date":"2026-12","product":"得意的一天100%純葵花油 1L"},
  {"id":"olive_oil","en":"Olive oil","zh":"橄欖油","cat":"Other","pack":500,"liq":true,"pack_price":339,"unit_price":678.0,"status":"verified","store":"PX Mart","date":"2026","product":"得意的一天頂級初榨橄欖油 500ml (原價339)"},
  {"id":"soy_sauce","en":"Soy sauce","zh":"醬油","cat":"Other","pack":1500,"liq":true,"pack_price":99,"unit_price":66.0,"promo":true,"status":"verified","store":"PX Mart","date":"2026","product":"金蘭自然甘甜醬油 1500ml"},
  {"id":"garlic","en":"Garlic","zh":"大蒜","cat":"Other","pack":300,"liq":false,"pack_price":99,"unit_price":330.0,"status":"verified","store":"PX Mart","date":"2026","product":"蒜球(產銷履歷) 約300g"},
  {"id":"ginger","en":"Ginger","zh":"薑","cat":"Other","pack":300,"liq":false,"pack_price":59,"unit_price":196.7,"status":"verified","store":"Carrefour","date":"2025","product":"履歷老薑 約300g"},
  {"id":"eggs","en":"Eggs","zh":"雞蛋","cat":"Dairy & Eggs","pack":630,"liq":false,"pack_price":104,"unit_price":165.1,"status":"verified","store":"PX Mart","date":"2026-12-14","product":"味全木崗高品質雞蛋 10入"}
];
// Vegetables and fruit follow the wholesale market every week (scripts/update-prices.mjs). The hand-checked
// shelf price stays the anchor; a factor is used only while it is fresh and was worked out for this shelf price.
export const LIVE_DATE=LIVE&&LIVE.updated&&Date.now()-Date.parse(LIVE.updated)<21*864e5?LIVE.updated:null;
if(LIVE_DATE)INGREDIENTS.forEach(i=>{const l=LIVE.items?.[i.id];if(!l||l.base_date!==i.date||!(l.factor>=0.7&&l.factor<=1.8)||l.factor===1)return;
  i.shelf_price=i.pack_price;i.unit_price=Math.round(i.unit_price*l.factor*10)/10;i.pack_price=Math.round(i.pack_price*l.factor);i.market={date:LIVE_DATE,change:Math.round((l.factor-1)*100)};});
// Everything else (meat, eggs, fish, rice, milk, oil...) follows the official retail price index, which comes out once a month. Eggs also follow this week's farm price.
const RETAIL=LIVE&&LIVE.retail;
export const RETAIL_MONTH=RETAIL&&RETAIL.month&&Date.now()-Date.parse(RETAIL.month+'-28')<100*864e5?RETAIL.month:null;
if(RETAIL_MONTH)INGREDIENTS.forEach(i=>{const l=RETAIL.items?.[i.id];if(!l||i.market||l.base_date!==i.date)return;const egg=l.farm&&Date.now()-Date.parse(l.farm)<21*864e5,f=egg?l.factor:l.index;if(!(f>=0.7&&f<=1.8)||Math.abs(f-1)<0.03)return;
  i.shelf_price=i.pack_price;i.unit_price=Math.round(i.unit_price*f*10)/10;i.pack_price=Math.round(i.pack_price*f);i.market={date:egg?l.farm:RETAIL_MONTH,change:Math.round((f-1)*100),src:egg?'egg':'retail'};});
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
const packLabel=i=>i.pack>=1000?(i.pack/1000)+(i.liq?' L':' kg'):i.pack+(i.liq?' ml':' g');
export function catalogText(){return INGREDIENTS.map(i=>`${i.id}=${i.en} NT$${i.unit_price}/${unitLabel(i)} (pack ${packLabel(i)})`).join('; ');}
// Food the student already has from earlier shopping: [{id,g}] with catalog ids only.
export function cleanHave(list){const m=new Map();(Array.isArray(list)?list:[]).slice(0,40).forEach(x=>{const c=BY.get(String(x?.id||''));const g=num(x?.g,1,5000);if(c&&g)m.set(c.id,Math.round((m.get(c.id)||0)+g))});return m;}
export const haveText=m=>[...m].map(([id,g])=>BY.get(id).en+' '+g+(BY.get(id).liq?' ml':' g')).join(', ');
const FRESH=new Set(['Meat','Seafood','Vegetables','Fruits']),FRESH_IDS=new Set(['tofu','firm_tofu','milk','soy_milk','greek_yogurt','bread']);
const isFresh=c=>FRESH.has(c.cat)||FRESH_IDS.has(c.id);
const num=(v,lo,hi)=>{const n=Number(v);return Number.isFinite(n)?Math.min(hi,Math.max(lo,n)):null;};
// Normalise a list of items from the model: [{id,g}] or [{name,g,price_per_kg}]
// A named item that is really a catalog item ("soy sauce", "carrots", "醬油") gets the catalog id and price.
const nameKey=t=>String(t||'').toLowerCase().replace(/[^\p{L}\p{N} ]+/gu,' ').replace(/\s+/g,' ').trim().replace(/(?<=[a-z]{3})(es|s)$/,'');
let NAME_ID=null;
function idForName(n){
  if(!NAME_ID){NAME_ID=new Map();Object.entries(NAMES_VI_FR_ES).forEach(([n,id])=>{const k=nameKey(n);if(k&&BY.has(id)&&id!=='tofu')NAME_ID.set(k,id)});INGREDIENTS.forEach(c=>[c.en,c.zh,c.id==='tofu'?'':c.id.replace(/_/g,' ')].forEach(x=>{const k=nameKey(x);if(k&&!NAME_ID.has(k))NAME_ID.set(k,c.id)}));[['oil','cooking_oil'],['vegetable oil','cooking_oil'],['salad oil','cooking_oil'],['沙拉油','cooking_oil'],['油','cooking_oil'],['rice','white_rice'],['白飯','white_rice'],['米飯','white_rice'],['egg','eggs'],['蛋','eggs'],['雞蛋','eggs'],['tofu','firm_tofu'],['豆腐','firm_tofu'],['毛豆','edamame'],['bánh mì','bread'],['bánh mì nướng','bread'],['bánh mì gối','bread'],['bánh mì sandwich','bread'],['toast','bread'],['吐司','bread'],['麵包','bread'],['pain','bread'],['pain de mie','bread'],['pan','bread'],['pan de molde','bread'],['pan tostado','bread'],['lentils','lentils'],['lentil','lentils'],['red lentils','lentils'],['dry lentils','lentils'],['小扁豆','lentils'],['紅扁豆','lentils'],['紅扁豆（小扁豆）','lentils'],['đậu lăng','lentils'],['đậu lăng đỏ','lentils'],['lentilles','lentils'],['lentilles corail','lentils'],['lentejas','lentils'],['lentejas rojas','lentils'],['毛豆仁','edamame'],['edamame','edamame'],['shelled edamame','edamame'],['đậu nành nhật','edamame'],['đậu edamame','edamame'],['tỏi','garlic'],['tỏi băm','garlic'],['minced garlic','garlic'],['ail','garlic'],['ail haché','garlic'],['ajo','garlic'],['ajo picado','garlic'],['gừng','ginger'],['gừng băm','ginger'],['minced ginger','ginger'],['gingembre','ginger'],['jengibre','ginger'],['蒜頭','garlic'],['蒜','garlic'],['蒜末','garlic'],['薑','ginger'],['trứng','eggs'],['mì','noodles_thin'],['mì gói','noodles_thin'],['mì tôm','noodles_thin'],['thịt gà','chicken_thigh'],['gà','chicken_thigh'],['cơm','white_rice'],['cơm nguội','white_rice'],['gạo','white_rice'],['đậu hũ','firm_tofu'],['đậu phụ','firm_tofu'],['œuf','eggs'],['huevo','eggs'],['riz','white_rice'],['arroz','white_rice'],['pak choi','bok_choy'],['baby bok choy','bok_choy'],['qing jiang cai','bok_choy'],['小白菜','bok_choy'],['油菜','bok_choy'],['leafy greens','bok_choy'],['green vegetables','bok_choy'],['greens','bok_choy'],['青菜','bok_choy'],['white radish','daikon'],['radish','daikon'],['sponge gourd','loofah'],['luffa','loofah'],['enoki','enoki'],['king oyster','king_oyster'],['eryngii','king_oyster'],['kabocha','pumpkin'],['squash','pumpkin'],['金瓜','pumpkin']].forEach(([a,b])=>NAME_ID.set(nameKey(a),b))}
  return NAME_ID.get(nameKey(n));
}
// Foods students' plans often use that are not in the price table: a fixed estimate in NT$ per kg, set by hand (not by the AI).
// Checked against shop pages in 2026: peppers NT$69 per 300 g on offer (大全聯), kimchi NT$129-170 per 600 g (全聯),
// canned tuna NT$179 for 3 x 185 g (Yahoo). The others, and the group prices at the end, are rough estimates.
const EXTRA=[
 [/(^|[\s(])(salt|muối|sel|sal)($|[\s),])|鹽/i,30,'other'],
 [/chickpea|鷹嘴豆|đậu gà|pois chiche|garbanzo/i,200,'protein'],
 [/tuna|鮪魚|cá ngừ|(^|\s)thon($|\s)|atún/i,320,'protein'],
 [/kimchi|kim chi|泡菜/i,250,'vegetables'],
 [/wood ear|black fungus|木耳|mộc nhĩ|nấm mèo|champignons? noirs?|oreja de madera/i,300,'vegetables'],
 [/black pepper|white pepper|pepper powder|ground pepper|胡椒|(^|\s)tiêu($|\s)|poivre|pimienta|powder|粉末|五香|spice|seasoning|gia vị|bột (tỏi|ớt|nghệ|cà ri)|épices|especias|香料|調味/i,800,'other'],
 [/bell pepper|capsicum|sweet pepper|甜椒|彩椒|青椒|ớt chuông|poivron|pimiento/i,250,'vegetables'],
 [/chil+i|辣椒|(^|\s)ớt($|\s)|piment|guindilla/i,300,'other'],
 [/cooked rice|leftover rice|cơm nguội|剩飯|riz cuit|arroz cocido/i,40,'staple'],
 [/starch|太白粉|地瓜粉|玉米粉|bột (bắp|năng|khoai)|fécule|maïzena|maicena|almidón/i,80,'other'],
 [/flour|麵粉|bột mì|farine|harina/i,50,'staple'],
 [/sugar|(^|[^花])糖|đường|sucre|azúcar/i,50,'other'],
 [/red beans?|mung beans?|紅豆|綠豆|薏仁|đậu (đỏ|xanh)|haricots? rouges?|azuki/i,130,'staple'],
 [/(^|\s)fruits?($|\s)|水果|trái cây|(^|\s)frutas?($|\s)|papaya|mango|pineapple|grapes?\b|kiwi|pear\b|watermelon|木瓜|芒果|鳳梨|葡萄|奇異果|西瓜|đu đủ|xoài|(^|\s)(ổi|cam|táo|dứa|nho)($|\s)|papaye|mangue|ananas|raisin|piña|uvas?\b/i,90,'vegetables'],
 [/cheese|起司|乳酪|phô mai|fromage|queso/i,500,'protein'],
 [/soy sauce|醬油|nước tương|sauce soja|salsa de soja|tamari|vinegar|醋|giấm|vinaigre|vinagre/i,200,'other'],
];
const EXTRA_KIND=[['protein',/thịt|(^|\s)(gà|heo|bò|cá|tôm|mực)($|\s)|trứng|đậu (hũ|phụ)|poulet|porc|bœuf|boeuf|poisson|crevette|œuf|oeuf|pollo|cerdo|ternera|pescado|huevo|bean|豆/i],['vegetables',/rau|(^|\s)cải|cà (chua|rốt)|dưa|hành|nấm|giá đỗ|măng|(^|\s)bí($|\s)|quả|trái|légume|chou|épinard|tomate|carotte|champignon|oignon|verdura|espinaca|zanahoria|cebolla|seta|fruta|蔥|椒|芹|茄/i],['staple',/cơm|gạo|(^|\s)(mì|bún|phở)($|\s)|bánh mì|khoai|cháo|riz|pâtes|pain|nouille|arroz|fideos|patata|tortilla|粉/i]];
const GROUP_PRICE={protein:300,vegetables:130,staple:90,other:400};
function extraOf(name){const n=String(name||''),x=EXTRA.find(([re])=>re.test(n));if(x)return x;const k=(NAME_KIND.find(([,re])=>re.test(n))||EXTRA_KIND.find(([,re])=>re.test(n))||['other'])[0];return [null,GROUP_PRICE[k],k];}
export function cleanItems(list){
  if(!Array.isArray(list))return [];
  return list.slice(0,14).map(x=>{
    const g=num(x?.g,1,1500);if(!g)return null;
    const cat=BY.get(String(x?.id||''))||BY.get(idForName(x?.name));
    if(cat)return {id:cat.id,g:Math.round(g)};
    // Foods outside the table get a fixed server estimate; the price the AI writes is never used.
    const name=String(x?.name||'').slice(0,40).trim();
    return name?{name,g:Math.round(g),price_per_kg:extraOf(name)[1]}:null;
  }).filter(Boolean);
}
const price=(it,f)=>{const c=BY.get(it.id);return (c?c.unit_price:it.price_per_kg)*f*it.g/1000;};
// Potato and sweet potato are a staple in Taiwan's food guide (全穀雜糧), so their cost is shown with the staple, not the vegetables.
const STAPLE_IDS=new Set(['potato','sweet_potato']);
// Items the AI named itself (no catalog id) are sorted by their name.
const NAME_KIND=[['protein',/chicken|pork|beef|lamb|duck|fish|salmon|tuna|shrimp|squid|clam|crab|egg|tofu|bean curd|edamame|lentil|chickpea|ham\b|sausage|雞|豬|牛|羊|鴨|魚|蝦|魷|蛤|蟹|蛋|豆腐|豆干|毛豆/i],['staple',/rice|noodle|bread|toast|bun|pasta|udon|ramen|vermicelli|potato|oat|tortilla|dumpling|taro|飯|米|麵|饅頭|吐司|地瓜|馬鈴薯|芋頭|燕麥/i],['vegetables',/cabbage|choy|greens|lettuce|spinach|kale|broccoli|cauliflower|carrot|tomato|cucumber|onion|scallion|pepper|eggplant|zucchini|squash|pumpkin|mushroom|sprout|corn|peas\b|okra|celery|radish|bamboo|seaweed|kelp|asparagus|bean|fruit|apple|banana|orange|guava|melon|菜|花椰|蘿蔔|番茄|瓜|菇|豆芽|玉米|筍|海帶|蘋果|香蕉|橘|芭樂/i]];
const kind=it=>{const c=BY.get(it.id);if(c)return STAPLE_IDS.has(c.id)?'staple':(KIND[c.cat]||'other');return extraOf(it.name)[2];};
const PANTRY=3; // NT$ per meal for oil, salt and seasoning
// Compute cost fields of one meal from its items. Returns true when items were usable.
// Raw food a proper meal needs at minimum (g). Guards against token portions when the model shrinks a meal to hit a budget.
const FLOOR={breakfast:40,lunch:70,dinner:70};
const MIN_G={breakfast:200,lunch:350,dinner:350};

// Nutrition from grams: the Taiwan FDA food composition database (_nutrition.mjs) for listed ingredients, and for anything else
// Taiwan's food exchange table (衛生福利部國民健康署 食物代換表, 2019).
// Per exchange: [protein g, fat g, carbs g, kcal]. Grams per exchange are the table's edible raw weights.
const EXCHANGE={lentil:[5,0,12,71],soy_bean:[7,3,5,75],grain:[2,0,15,70],veg:[1,0,5,25],fruit:[0,0,15,60],oil:[0,5,0,45],lean:[7,3,0,55],medium:[7,5,0,75],high:[7,10,0,120],milk_whole:[8,8,12,150],milk_low:[8,4,12,120],none:[0,0,0,0]};
const NUTR={white_rice:['grain',20],brown_rice:['grain',20],oats:['grain',20],pasta:['grain',20],noodles_thin:['grain',20],noodles_egg:['grain',20],bread:['grain',25],potato:['grain',90],sweet_potato:['grain',55],
 chicken_breast:['lean',30],chicken_thigh:['lean',35],pork_loin:['lean',35],fish_fillet:['lean',35],shrimp:['lean',50],soy_milk:['lean',260],
 chicken_wings:['medium',40],beef:['medium',35],salmon:['medium',35],eggs:['medium',55],eggs_premium:['medium',55],tofu:['medium',80],firm_tofu:['medium',80],edamame:['soy_bean',50],lentils:['lentil',20],
 pork_belly:['high',35],ground_pork:['high',35],ground_beef:['high',35],
 milk:['milk_whole',240],greek_yogurt:['milk_low',210],banana:['fruit',95],apple:['fruit',130],cooking_oil:['oil',5],olive_oil:['oil',5],soy_sauce:['none',100]};
const NAMED_GROUP=[[/edamame|毛豆|đậu nành nhật/i,'soy_bean',50],[/lentil|lentille|lenteja|小扁豆|紅扁豆|đậu lăng/i,'lentil',20],[/cabbage|bok choy|choy|greens|lettuce|spinach|kale|broccoli|carrot|tomato|cucumber|onion|scallion|leek|pepper|eggplant|zucchini|mushroom|sprout|celery|radish|bamboo|seaweed|kelp|green bean|basil|cilantro|garlic|ginger|菜|蔥|菇|筍|瓜|椒|rau|cải|nấm|hành/i,'veg',100],[/rice|noodle|vermicelli|oat|flour|飯|米|麵|粉|gạo|bún|mì/i,'grain',20],[/chicken|pork|beef|fish|shrimp|squid|egg|tofu|雞|豬|牛|魚|蝦|蛋|豆腐|thịt|gà|cá|tôm|trứng/i,'medium',40],[/oil|油/i,'oil',5],[/fruit|orange|guava|papaya|grape|kiwi|水果|芭樂|橘|trái cây|quả/i,'fruit',130]];
function exchangeOf(it){if(it.id){const n=NUTR[it.id]||(BY.get(it.id)?.cat==='Vegetables'?['veg',100]:null);return n}const name=String(it.name||'');for(const [re,g,w] of NAMED_GROUP)if(re.test(name))return [g,w];return null}
// Returns {calories,protein_g,carbs_g,fat_g} or null when too much of the meal is unknown.
function nutritionOf(items){let p=0,f=0,c=0,k=0,known=0,all=0;
  items.forEach(it=>{all+=it.g;const t=it.id&&TFDA[it.id];if(t){const x=it.g*(t[5]||1)/100;known+=it.g;k+=t[0]*x;p+=t[1]*x;f+=t[2]*x;c+=t[3]*x;return}const n=exchangeOf(it);if(!n)return;known+=it.g;const [g,w]=n,e=EXCHANGE[g],x=it.g/w;p+=e[0]*x;f+=e[1]*x;c+=e[2]*x;k+=e[3]*x});
  if(!all||known/all<0.85)return null;return {calories:Math.round(k),protein_g:Math.round(p),carbs_g:Math.round(c),fat_g:Math.round(f)}}
// Fruit and drinks a bought meal may add from the grocery list (no cooking needed).
const ADDON_IDS=new Set(['banana','apple','soy_milk','milk','greek_yogurt']);
// Still over budget after the bought sides went: fruit or drink added to a filling bought meal goes next.
// The meal stays a full meal; the fruit can come back as an optional extra. Returns the names taken out.
// An item the student cannot eat that has a plain twin is swapped before checking: egg tofu -> firm tofu, egg noodles -> thin noodles.
const TWIN={tofu:'firm_tofu',noodles_egg:'noodles_thin',eggs_premium:'eggs'};
// The meal's words follow the swap, so the name does not still say "egg tofu".
const TWIN_WORDS={tofu:[[/雞蛋豆腐|鸡蛋豆腐|蛋豆腐/g,'板豆腐'],[/egg tofu/gi,'firm tofu'],[/đậu (?:hũ|phụ) (?:non )?trứng/gi,'đậu phụ'],[/tofu (?:aux|à l')\s?œufs?/gi,'tofu ferme'],[/tofu de huevo/gi,'tofu firme']],noodles_egg:[[/雞蛋麵|蛋麵/g,'細麵'],[/egg noodles?/gi,'thin noodles'],[/mì trứng/gi,'mì sợi'],[/nouilles aux œufs/gi,'nouilles fines'],[/fideos de huevo/gi,'fideos finos']]};
// The model sometimes picks egg tofu (id "tofu") for a dish it calls firm tofu: follow the dish's own words.
const FIRM_TOFU=/firm tofu|板豆腐|老豆腐|tofu (ferme|firme|duro)|đậu phụ (cứng|chiên|rán)|đậu hũ (cứng|chiên)/i,EGG_TOFU=/egg tofu|雞蛋豆腐|tofu (aux|à l’|à l')œufs?|tofu de huevo|đậu (phụ|hũ) trứng/i;
export function matchTofu(meals){let n=0;(meals||[]).forEach(m=>{if(!m||!Array.isArray(m.items))return;const t=[m.name,m.description,m.protein].join(' ');if(!FIRM_TOFU.test(t)||EGG_TOFU.test(t)||m.items.some(it=>it?.id==='firm_tofu'))return;m.items.forEach(it=>{if(it?.id==='tofu'){it.id='firm_tofu';n++}})});return n;}
export function swapUnsafeItems(meals,allow){matchTofu(meals);if(!allow)return 0;let n=0;(meals||[]).forEach(m=>{if(!m||!Array.isArray(m.items))return;const done=new Set();m.items.forEach(it=>{const t=TWIN[it?.id];if(t&&!allow('item',it.id)&&allow('item',t)){done.add(it.id);it.id=t;n++}});
  // The AI may pick the safe item but still write "egg tofu" in the name: fix the words too.
  Object.entries(TWIN).forEach(([bad,good])=>{if(!allow('item',bad)&&m.items.some(it=>it?.id===good))done.add(bad)});
  done.forEach(id=>{const rules=TWIN_WORDS[id]||[];const fix=v=>typeof v==='string'?rules.reduce((a,[re,to])=>a.replace(re,w=>/^[A-ZÀ-Ỹ]/.test(w)?to[0].toUpperCase()+to.slice(1):to),v):v;['name','description','how','preparation','protein','vegetables','staple'].forEach(k=>{if(m[k])m[k]=fix(m[k])});['ingredients','steps'].forEach(k=>{if(Array.isArray(m[k]))m[k]=m[k].map(fix)})})});return n}
// Cheap catalog items with their shop price per 100 g, so a budget retry can aim at real numbers.
export function cheapPrices(allow=()=>true){return INGREDIENTS.filter(c=>['eggs','firm_tofu','ground_pork','chicken_breast','chicken_thigh','fish_fillet','cabbage','carrot','bok_choy','tomato','onion','daikon','enoki','white_rice','noodles_thin','sweet_potato','bread','oats'].includes(c.id)&&allow('item',c.id)).map(c=>`${c.id} NT$${Math.max(1,Math.round(c.unit_price/10))}/100g`).join(', ')}
export function trimAddons(meals,overBy){
  let left=overBy;const gone=[];
  for(const m of meals){
    if(left<=0)break;if(!m||!Array.isArray(m.buy)||!m.buy.length||!Array.isArray(m.items))continue;
    const fill=m.buy.reduce((a,b)=>a+((READY_BY.get(b?.id)||{}).fill||0)*(Number(b.qty)||1),0);if(fill<(String(m.meal||'').toLowerCase()==='breakfast'?1:1.5))continue;
    const add=cleanItems(m.items).filter(i=>ADDON_IDS.has(i.id));if(!add.length)continue;
    const names=[];add.forEach(i=>{const c=BY.get(i.id);left-=c.unit_price*Math.min(i.g,300)/1000;names.push(c.en,c.zh)});
    m.items=[];['steps','ingredients'].forEach(k=>{if(Array.isArray(m[k]))m[k]=m[k].filter(t=>!names.some(n=>String(t).toLowerCase().includes(n.toLowerCase())))});
    ['how','description','preparation'].forEach(k=>{if(typeof m[k]==='string')m[k]=withoutNames(m[k],names)});
    gone.push(...names);
  }
  return gone;
}
function priceMeal(meal,f,minPortions){
  // A bought meal: priced from the ready-made list, no groceries.
  const buy=cleanBuy(meal.buy);
  if(buy.length){const c=readyCost(buy),add=cleanItems(meal.items).filter(i=>ADDON_IDS.has(i.id)).slice(0,3).map(i=>({id:i.id,g:Math.min(i.g,300)})),ac=add.map(i=>Math.round(price(i,f)));meal.buy=buy;meal.bought=true;meal.buy_list=readyList([buy]);meal.items=add;if(add.length)meal.addons=add.map((i,k)=>({id:i.id,g:i.g,price_twd:String(ac[k])}));else delete meal.addons;const a=ac.reduce((x,y)=>x+y,0);delete meal.component_costs;delete meal.component_items;delete meal.nutrition;delete meal.nutrition_basis;{const n=readyNutrition(buy),x=add.length?nutritionOf(add):null;if(n&&(!add.length||x)){if(x)for(const k in n)n[k]+=x[k];meal.nutrition=n;meal.nutrition_basis='label'}}meal.approx_cost_twd=c.lo===c.hi?String(c.lo+a):(c.lo+a)+'-'+(c.hi+a);return true}
  delete meal.buy;delete meal.bought;delete meal.buy_list;delete meal.addons;
  const items=cleanItems(meal.items);
  if(!items.length){
    // The model gave no usable ingredient list, so its own price is unchecked. Never show a price below what the ingredients of a real meal cost.
    const floor=FLOOR[String(meal.meal||'').toLowerCase()]||60,nums=String(meal.approx_cost_twd||'').match(/\d+(?:\.\d+)?/g)||[];
    if(!nums.length||Math.max(...nums.map(Number))<floor)meal.approx_cost_twd=floor+'-'+(floor+25);
    return false;
  }
  if(minPortions){const gt=items.reduce((a,i)=>a+i.g,0),min=MIN_G[String(meal.meal||'').toLowerCase()]||300;if(gt<min){const k=Math.min(2,min/gt);items.forEach(i=>{i.g=Math.round(i.g*k)})}}
  const parts={protein:0,vegetables:0,staple:0,other:0},which={protein:[],vegetables:[],staple:[]};
  items.forEach(it=>{const k=kind(it);parts[k]+=price(it,f);if(which[k]&&which[k].length<3)which[k].push(it.id||String(it.name||'').slice(0,40));});
  const total=Math.round(parts.protein+parts.vegetables+parts.staple+parts.other+PANTRY);
  meal.items=items;
  const nu=nutritionOf(items);if(nu){meal.nutrition=nu;meal.nutrition_basis=items.every(it=>TFDA[it.id])?'tfda':'mixed'}
  meal.approx_cost_twd=String(total);
  // Each part shows only its own ingredients; oil, seasoning and other small basics are their own line, so the parts add up to the meal total.
  meal.component_costs={protein:String(Math.round(parts.protein)),vegetables:String(Math.round(parts.vegetables)),staple:String(Math.round(parts.staple)),other:String(total-Math.round(parts.protein)-Math.round(parts.vegetables)-Math.round(parts.staple))};
  meal.component_items=which;
  return true;
}
// Shopping list: add up the grams for every item. price_twd is the cost of the portion you use (so it matches the meal costs);
// packTotal is what the whole packs cost at the shelf.
function shoppingFrom(itemLists,f,have=new Map()){
  const tot=new Map();
  itemLists.flat().forEach(it=>{const k=it.id||('x:'+it.name.toLowerCase());const o=tot.get(k)||{it,g:0};o.g+=it.g;tot.set(k,o);});
  let packTotal=0;const left=[];
  const list=[...tot.values()].map(({it,g})=>{
    const c=BY.get(it.id),u=c?.liq?'ml':'g',used=Math.round(g);
    if(!c){const p=Math.max(1,Math.round(it.price_per_kg*f*g/1000));packTotal+=p;return {item:it.name,quantity:used+' g',category:'other',price_twd:String(p)};}
    const h=Math.min(have.get(c.id)||0,g),need=g-h,packs=need>0.5?Math.max(1,Math.ceil(need/c.pack-0.05)):0,size=packLabel(c);
    packTotal+=Math.round(c.pack_price*f*packs);
    const rest=(have.get(c.id)||0)+packs*c.pack-g;if(rest>=1)left.push({id:c.id,g:Math.round(rest),fresh:isFresh(c),value:Math.round(rest*c.unit_price*f/1000)});
    const row={id:c.id,item:c.en+' ('+c.zh+')',quantity:used+' '+u+(packs?' · '+(packs>1?packs+' × ':'')+'pack '+size:''),category:SHOP[KIND[c.cat]||'other'],price_twd:String(Math.max(1,Math.round(c.unit_price*f*g/1000))),pack_price_twd:String(Math.round(c.pack_price*f*packs))};
    if(h>=1)row.have_g=Math.round(h);
    return row;
  });
  have.forEach((g,id)=>{if(!tot.has(id)){const c=BY.get(id);left.push({id,g,fresh:isFresh(c),value:Math.round(g*c.unit_price*f/1000)})}});
  left.sort((a,b)=>(b.fresh-a.fresh)||(b.value-a.value));
  return {list,packTotal,leftovers:left};
}
// The student's own ingredients: when the AI picks a sibling of something the student already has (eggs / premium eggs,
// thin / egg noodles, white / brown rice), use the one they have, so the shopping list does not ask them to buy it again.
const PANTRY_FAMILY=[['eggs','eggs_premium'],['noodles_thin','noodles_egg'],['firm_tofu','tofu'],['white_rice','brown_rice'],['chicken_thigh','chicken_breast'],['cooking_oil','olive_oil']];
export function alignPantry(meals,pantry,allow){if(!pantry||!pantry.size)return 0;let n=0;(meals||[]).forEach(m=>{if(!m||!Array.isArray(m.items))return;m.items.forEach(it=>{if(!it?.id||pantry.has(it.id))return;const fam=PANTRY_FAMILY.find(f=>f.includes(it.id));const own=fam&&fam.find(id=>id!==it.id&&pantry.has(id)&&(!allow||allow('item',id)));if(own){it.id=own;n++}})});return n}
// Last resort for a meal that still has no protein, vegetable or staple after the AI repair: add a plain one
// (tofu or eggs, blanched greens, rice) and say so in the meal name. Returns true if something was added.
const TOPUP_NAMES={firm_tofu:['tofu','板豆腐','đậu phụ','tofu ferme','tofu firme'],eggs:['eggs','雞蛋','trứng','œufs','huevos'],soy_milk:['soy milk','豆漿','sữa đậu nành','lait de soja','leche de soja'],chicken_breast:['chicken breast','雞胸肉','ức gà','blanc de poulet','pechuga de pollo'],bok_choy:['blanched bok choy','燙青江菜','cải thìa luộc','pak-choï blanchi','bok choy escaldado'],cabbage:['cabbage','高麗菜','bắp cải','chou','repollo'],spinach:['spinach','燙菠菜','rau chân vịt','épinards','espinacas'],lentils:['red lentils','紅扁豆','đậu lăng đỏ','lentilles corail','lentejas rojas'],white_rice:['rice','白飯','cơm trắng','riz','arroz'],sweet_potato:['sweet potato','地瓜','khoai lang','patate douce','batata']};
const TOPUP={no_protein:{breakfast:[['eggs',55],['soy_milk',250],['firm_tofu',100],['lentils',40]],main:[['firm_tofu',150],['eggs',110],['chicken_breast',120],['lentils',60]]},no_vegetables:{main:[['bok_choy',120],['cabbage',120],['spinach',120]]},no_staple:{main:[['white_rice',80],['sweet_potato',150]]}};
const langIdx=l=>/中文|zh/i.test(l)?1:/Tiếng Việt|^vi/i.test(l)?2:/Fran|^fr/i.test(l)?3:/Espa|^es/i.test(l)?4:0;
export function topUp(meal,codes,allow,lang='English'){
  if(!meal||!Array.isArray(meal.items)||(Array.isArray(meal.buy)&&meal.buy.length))return false;
  const slot=String(meal.meal||'').toLowerCase(),li=langIdx(String(lang||'')),add=[];
  for(const c of ['no_protein','no_vegetables','no_staple']){if(!codes.includes(c))continue;const t=TOPUP[c],list=(slot==='breakfast'&&t.breakfast)||t.main;const pick=list.find(([id])=>(!allow||allow('item',id))&&!meal.items.some(i=>i?.id===id));if(pick)add.push(pick)}
  if(!add.length)return false;
  add.forEach(([id,g])=>{meal.items.push({id,g});if(Array.isArray(meal.ingredients))meal.ingredients.push(g+(id==='soy_milk'?' ml ':' g ')+TOPUP_NAMES[id][li])});
  meal.name=String(meal.name||'')+' + '+add.map(([id])=>TOPUP_NAMES[id][li]).join(' + ');
  return true;
}
// Still over budget after the AI repairs: make the meat or fish portion of cooked meals smaller (never under 100 g) and put the
// same weight back as the cheapest vegetable already in that meal, so the dish and the portion size stay the same.
// The most expensive meal goes first. Returns the NT$ saved (by our unit prices).
const MEAT=new Set(['chicken_breast','chicken_thigh','chicken_wings','pork_loin','pork_belly','ground_pork','beef','ground_beef','salmon','shrimp','fish_fillet']);
export function trimMeat(meals,overBy){let left=overBy,saved=0;const cost=m=>(m.items||[]).reduce((a,it)=>a+(BY.get(it?.id)?.unit_price||0)*(Number(it?.g)||0)/1000,0);
  const cooked=(meals||[]).filter(m=>m&&Array.isArray(m.items)&&!(Array.isArray(m.buy)&&m.buy.length)).sort((a,b)=>cost(b)-cost(a));
  for(const m of cooked){if(left<=0.5)break;const veg=m.items.filter(it=>BY.get(it?.id)?.cat==='Vegetables'&&!['potato','sweet_potato'].includes(it.id)).sort((a,b)=>BY.get(a.id).unit_price-BY.get(b.id).unit_price)[0];if(!veg)continue;
    for(const it of m.items.filter(it=>MEAT.has(it?.id)&&Number(it.g)>100).sort((a,b)=>BY.get(b.id).unit_price-BY.get(a.id).unit_price)){
      const per=(BY.get(it.id).unit_price-BY.get(veg.id).unit_price)/1000;if(per<=0)continue;const dg=Math.min(Number(it.g)-100,Math.ceil(left/per/5)*5);if(dg<=0)continue;
      it.g=Number(it.g)-dg;veg.g=Number(veg.g)+dg;left-=dg*per;saved+=dg*per;if(left<=0.5)break}}
  return Math.round(saved)}
// Small leftovers of fresh vegetables and fruit go into the meals that already use them (up to 1.5 times the portion, at most 100 g more),
// so a pack bought is used up instead of left to spoil. Returns what was added.
function absorb(meals,f,have,extraItems=[]){
  const tot=new Map();[...meals.map(m=>m.items),extraItems].flat().forEach(it=>{if(it&&it.id)tot.set(it.id,(tot.get(it.id)||0)+it.g)});
  const added=[];
  tot.forEach((g,id)=>{const c=BY.get(id);if(!c||!(c.cat==='Vegetables'||c.cat==='Fruits')||have.has(id))return;
    const packs=Math.max(1,Math.ceil(g/c.pack-0.05)),rest=packs*c.pack-g;if(rest<20||rest>0.5*c.pack)return;
    let put=0;meals.forEach(m=>m.items.forEach(it=>{if(it.id!==id)return;const add=Math.min(Math.round(rest*it.g/g),Math.round(it.g*0.5),100);if(add>0){it.g+=add;put+=add}}));
    if(put>0)added.push({id,g:put});});
  if(added.length)meals.forEach(m=>priceMeal(m,f,false));
  return added;
}
function basis(lists,region,packTotal){
  const ids=new Set(lists.flat().map(i=>i.id||'x'));let ver=0,est=0,off=0;
  lists.flat().forEach(()=>{});ids.forEach(id=>{const c=BY.get(id);if(!c)off++;else if(c.status==='verified')ver++;else est++;});
  return {region:region?.id||'',region_en:region?.en||'Taiwan',store:'PX Mart / Carrefour',checked:PRICE_DATE,pack_total:packTotal,verified:ver,estimated:est,other:off,nearby:region?.nearby||[]};
}
// plan.mjs: {meals:[...], shopping:[...]}. keepItems: items of meals that stay (replace flow). have: Map of food already at home.
// Optional extras for bought meals: what the meal lacks (protein, vegetables or fruit, enough food) and how to add it.
// A ready-made side at the same store when the day's budget still allows it, otherwise a cheap item from a market or supermarket.
const ADDON_KIND={banana:'fruit',apple:'fruit',soy_milk:'protein',milk:'protein',greek_yogurt:'protein'};
const SIDE_FOR={protein:['r_tea_egg','r_peeled_egg','r_soy_milk','r_salt_egg','r_salt_chicken'],vegetables:['r_roast_corn','r_banana','r_green_veg','r_corn'],filling:['r_roast_corn','r_sweet_potato','r_onigiri','r_corn','r_tea_egg']};
// Cheap things that need no cooking. Breakfast gets fruit rather than raw vegetables.
const MARKET_FOR={protein:[{id:'soy_milk',g:260},{id:'eggs',g:55},{id:'milk',g:240}],vegetables:[{id:'cucumber',g:100},{id:'tomato',g:150}],breakfast_vegetables:[{id:'banana',g:100},{id:'apple',g:150}],filling:[{id:'banana',g:100},{id:'bread',g:50}]};
const firstNum=s=>{const m=String(s||'').match(/\d+/);return m?Number(m[0]):0};
function suggestFor(meals,left,f,allow=()=>true){
  meals.forEach(m=>{
    if(!m||!m.bought||!Array.isArray(m.buy)){if(m)delete m.suggest;return}
    const slot=String(m.meal||'').toLowerCase(),k=new Set(),set=mealChains(m.buy),out=[];let fill=0;
    m.buy.forEach(b=>{const r=READY_BY.get(b.id);if(!r)return;r.kinds.forEach(x=>k.add(x));fill+=r.fill*b.qty});
    (m.addons||[]).forEach(a=>{const x=ADDON_KIND[a.id];if(x)k.add(x);fill+=0.5});
    const add=need=>{
      let opts=SIDE_FOR[need].filter(id=>sideAt(id,set)&&!m.buy.some(b=>b.id===id)&&allow('ready',id)).map(id=>READY_BY.get(id));
      if(need==='filling'&&opts.some(o=>o.fill>=1))opts=opts.filter(o=>o.fill>=1);
      opts.sort((a,b)=>(a.price_max||a.price)-(b.price_max||b.price));
      const o=opts[0],p=o?(o.price_max||o.price):0;
      if(o&&(left===null||left>=p)){out.push({need,type:'store',id:o.id,store:o.store,price_twd:o.price_max?o.price+'-'+o.price_max:String(o.price)});if(left!==null)left-=p;fill+=o.fill;o.kinds.forEach(x=>k.add(x));return}
      const list=MARKET_FOR[need==='vegetables'&&slot==='breakfast'?'breakfast_vegetables':need].filter(x=>allow('item',x.id)),mk=list.find(x=>!out.some(y=>y.id===x.id))||list[0],c=mk&&BY.get(mk.id);if(!c)return;const pr=Math.max(1,Math.round(c.unit_price*f*mk.g/1000));
      out.push({need,type:'market',id:mk.id,g:mk.g,price_twd:String(pr),pack:packLabel(c),pack_price_twd:String(Math.round(c.pack_price*f)),tight:!!o&&left!==null});if(left!==null)left-=pr;fill+=need==='vegetables'?(mk.id==='banana'?0.5:0):0.5;
    };
    if(!k.has('protein'))add('protein');
    if(!k.has('vegetables')&&!k.has('fruit'))add('vegetables');
    if(fill<(slot==='breakfast'?1:2))add('filling');
    if(out.length)m.suggest=out.slice(0,3);else delete m.suggest;
  });
}
// Catalog ids for what the student typed as already in the kitchen ("2 eggs, half a cabbage, rice"), plus ids the page matched in other languages.
// These are left out of the shopping list.
const ZH_ONE={'蛋':['eggs','eggs_premium'],'米':['white_rice'],'飯':['white_rice']};
export function pantryIds(text,extra=[]){
  const out=new Set((Array.isArray(extra)?extra:[]).slice(0,60).map(String).filter(id=>BY.has(id)));
  const terms=String(text||'').toLowerCase().split(/[,，、;；\n/]+|\s+and\s+/).map(t=>t.replace(/[\d.]+\s*(?:(?:g|kg|ml|l|pcs|pieces)(?![\p{L}]))?/gu,' ').replace(/(?<![\p{L}])(?:half|a|an|one|two|three|some|box|boxes|pack|packs|bag|bags|of|bottle|can|cans|fresh)(?![\p{L}])/gu,' ').replace(/\s+/g,' ').trim()).filter(Boolean);
  terms.forEach(t=>{
    if(/[\u3400-\u9fff]/.test(t)){Object.entries(ZH_ONE).forEach(([k,ids])=>{if(t===k)ids.forEach(id=>out.add(id))});INGREDIENTS.forEach(c=>{if(c.zh&&(t.includes(c.zh)||(t.length>=2&&c.zh.includes(t))))out.add(c.id)});return}
    // Vietnamese, French and Spanish names ("4 quả trứng", "2 gói mì", "des œufs") match the page's ingredient names.
    const STOP=new Set(['quả','trái','gói','củ','hộp','bó','cái','con','miếng','lát','bịch','chai','lon','ít','vài','một','hai','ba','nửa','une','un','des','de','du','la','le','les','d','una','unos','unas','paquete','paquetes','bolsa','caja','medio','media']);
    const loc=t.split(' ').filter(w=>w&&!STOP.has(w)).join(' ');
    if(loc){const direct=idForName(loc);if(direct)out.add(direct);else Object.entries(NAMES_VI_FR_ES).forEach(([n,id])=>{const k=n.toLowerCase();if(!BY.has(id)||id==='tofu')return;if(loc===k||(k.length>=4&&loc.includes(k))||(loc.length>=2&&k.startsWith(loc+' ')))out.add(id)})}
    const sing=t.replace(/(oes|es|s)$/,m=>m==='oes'?'o':'');
    INGREDIENTS.forEach(c=>{
      const en=c.en.toLowerCase(),w=en.split(' ');
      if((c.id==='soy_milk'||c.id==='soy_sauce')&&!/soy/.test(t))return;if(c.id==='sweet_potato'&&!/sweet/.test(t))return;
      if(en===t||en===sing||en.replace(/s$/,'')===sing||(w.length>1&&(w[0]===sing||w[w.length-1]===sing||w[w.length-1]===t))||(t.length>=4&&t.includes(en)))out.add(c.id);
    });
  });
  return out;
}
const dayLeft=(meals,budget)=>budget>0?budget-meals.reduce((a,m)=>a+firstNum(m&&m.approx_cost_twd),0):null;
export function enrichPlan(plan,{region=null,keepItems=[],minPortions=false,have=new Map(),keepBuys=[],lang='English',budget=0,allow,pantry=new Set()}={}){
  const f=region?.factor||1;let ok=false;
  plan.meals.forEach(m=>{if(priceMeal(m,f,minPortions))ok=true;});
  if(!ok)return plan;
  const priced=plan.meals.filter(m=>m.component_costs&&Array.isArray(m.items)),keep=cleanItems(keepItems);
  const ab=absorb(priced,f,have,keep);
  const lists=priced.map(m=>m.items).concat(plan.meals.filter(m=>m.bought&&m.items?.length).map(m=>m.items));keep.length&&lists.push(keep);
  const hv=new Map(have);pantry.forEach(id=>hv.set(id,1e6));const sh=shoppingFrom(lists,f,hv);if(pantry.size)sh.list=sh.list.filter(x=>!pantry.has(x.id));plan.shopping=sh.list;plan.leftovers=sh.leftovers;if(ab.length)plan.absorbed=ab;if(have.size)plan.have=[...have].map(([id,g])=>({id,g}));
  const rl=readyList([...plan.meals.filter(m=>m.bought).map(m=>m.buy),cleanBuy(keepBuys)]);if(rl.length)plan.ready_list=rl;else delete plan.ready_list;
  plan.meals.forEach(m=>{if(m.bought)m.name=boughtName(m.buy,lang)});suggestFor(plan.meals,dayLeft(plan.meals,budget),f,allow);
  plan.price_basis=basis(lists,region,sh.packTotal);
  return plan;
}
// week.mjs: {days:[{meals:[...]}], shopping:[strings]}
export function enrichWeek(plan,{region=null,minPortions=false,have=new Map(),lang='English',budget=0,allow,pantry=new Set()}={}){
  const f=region?.factor||1;let ok=false;
  plan.days.forEach(d=>d.meals.forEach(m=>{if(priceMeal(m,f,minPortions))ok=true;}));
  if(!ok)return plan;
  const priced=plan.days.flatMap(d=>d.meals).filter(m=>m.component_costs&&Array.isArray(m.items));
  const ab=absorb(priced,f,have);
  const lists=priced.map(m=>m.items).concat(plan.days.flatMap(d=>d.meals).filter(m=>m.bought&&m.items?.length).map(m=>m.items));
  const hv=new Map(have);pantry.forEach(id=>hv.set(id,1e6));const sh=shoppingFrom(lists,f,hv);if(pantry.size)sh.list=sh.list.filter(x=>!pantry.has(x.id));plan.shopping=sh.list.map(s=>s.item+' · '+s.quantity+' · NT$'+s.price_twd);plan.shopping_items=sh.list;plan.leftovers=sh.leftovers;if(ab.length)plan.absorbed=ab;if(have.size)plan.have=[...have].map(([id,g])=>({id,g}));
  const rl=readyList(plan.days.flatMap(d=>d.meals).filter(m=>m.bought).map(m=>m.buy));if(rl.length)plan.ready_list=rl;
  plan.days.forEach(d=>{d.meals.forEach(m=>{if(m.bought)m.name=boughtName(m.buy,lang)});suggestFor(d.meals,dayLeft(d.meals,budget),f,allow)});
  plan.price_basis=basis(lists,region,sh.packTotal);
  return plan;
}
// Re-price the shopping list of a plan whose meals already carry items (after one meal of a weekly plan is replaced). No AI call.
export function repriceLists(rawLists,{region=null,have=new Map(),buys=[]}={}){
  const f=region?.factor||1,lists=(Array.isArray(rawLists)?rawLists:[]).slice(0,21).map(cleanItems).filter(l=>l.length),bl=(Array.isArray(buys)?buys:[]).slice(0,21).map(cleanBuy).filter(l=>l.length);
  if(!lists.length&&!bl.length)return null;
  const sh=shoppingFrom(lists,f,have);
  return {shopping:sh.list.map(s=>s.item+' · '+s.quantity+' · NT$'+s.price_twd),shopping_items:sh.list,leftovers:sh.leftovers,ready_list:readyList(bl),price_basis:basis(lists,region,sh.packTotal)};
}

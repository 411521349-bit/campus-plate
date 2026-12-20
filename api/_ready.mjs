// Ready-made food a student can buy instead of cooking, with prices from news reports and chain announcements.
// kinds: what the item gives a meal (for the meal check). allergens: known from the item itself; packaged food still needs a label check.
// price_max: the item has a price range (several products or shops).
export const READY_DATE='2026-12-20';
export const READY=[
 {id:'r_onigiri',en:'Rice ball (onigiri)',zh:'御飯糰',store:'7-Eleven / FamilyMart',price:30,price_max:35,kinds:['staple'],allergens:[],source:'China Times 2025: about NT$30–35 each'},
 {id:'r_tea_egg',en:'Tea egg',zh:'茶葉蛋',store:'7-Eleven / FamilyMart',price:10,price_max:13,kinds:['protein'],allergens:['egg'],source:'TVBS Supertaste: 7-Eleven NT$10, FamilyMart NT$13'},
 {id:'r_corn',en:'Golden corn cob',zh:'黃金玉米棒',store:'7-Eleven',price:49,kinds:['staple','vegetables'],allergens:[],source:'UDN 2026-04-15: NT$49'},
 {id:'r_dumplings',en:'Corn and chicken dumplings',zh:'21Plus 玉米雞肉熟水餃',store:'7-Eleven',price:59,kinds:['staple','protein'],allergens:['wheat'],source:'UDN 2026-04-15: NT$59'},
 {id:'r_fit_box',en:'Grilled pork and vegetable box',zh:'Simple Fit 嫩烤里肌多彩鮮蔬餐盒',store:'7-Eleven',price:99,kinds:['protein','vegetables','staple'],allergens:[],source:'UDN 2026-04-15: NT$99, vegetables, protein and starch'},
 {id:'r_chicken_rice',en:'Chiayi-style chicken rice',zh:'21Plus 嘉義風味雞肉飯',store:'7-Eleven',price:99,kinds:['protein','vegetables','staple'],allergens:['egg','soy'],source:'SETN 2026-09-16: NT$99, chicken, bamboo shoots, fried tofu and a braised egg'},
 {id:'r_bento',en:'Convenience store bento',zh:'超商便當',store:'7-Eleven / FamilyMart',price:99,price_max:129,kinds:['protein','vegetables','staple'],allergens:[],source:'SETN 2026-09-16: new bentos NT$99–129'},
 {id:'r_fm_main',en:'Rice or noodle main dish',zh:'全家 99元主食',store:'FamilyMart',price:99,kinds:['protein','staple'],allergens:[],source:'UDN 2026-04-29: FamilyMart NT$99 main dishes'},
 {id:'r_cold_noodles',en:'Cold noodles',zh:'涼麵',store:'FamilyMart',price:69,kinds:['staple'],allergens:['wheat','sesame'],source:'UDN 2026-04: FamilyMart, NT$69'},
 {id:'r_egg_crepe',en:'Egg crepe with filling',zh:'加料蛋餅',store:'Breakfast shop',price:40,price_max:45,kinds:['staple','protein'],allergens:['egg','wheat'],source:'TVBS 2026-10: filled egg crepes now NT$40 or more at many shops'},
 {id:'r_lurou',en:'Braised pork rice with egg and vegetables (small)',zh:'鬍鬚張 小碗飄香滷肉飯',store:'Formosa Chang 鬍鬚張',price:71,kinds:['protein','vegetables','staple'],allergens:['egg','soy'],source:'Mirror Media 2026-02: NT$71, with egg and vegetables'}
];
export const READY_BY=new Map(READY.map(r=>[r.id,r]));
export const readyCatalogText=()=>READY.map(r=>`${r.id}=${r.en} (${r.zh}, ${r.store}) NT$${r.price}${r.price_max?'-'+r.price_max:''}`).join('; ');
export function cleanBuy(list){return (Array.isArray(list)?list:[]).slice(0,6).map(x=>({id:String(x?.id||''),qty:Math.min(4,Math.max(1,Math.round(Number(x?.qty)||1)))})).filter(x=>READY_BY.has(x.id))}
// Price of a bought meal and the list of what to buy.
export function readyCost(buy){let lo=0,hi=0;buy.forEach(b=>{const r=READY_BY.get(b.id);lo+=r.price*b.qty;hi+=(r.price_max||r.price)*b.qty});return {lo,hi}}
export function readyList(buyLists){const m=new Map();buyLists.flat().forEach(b=>{const r=READY_BY.get(b.id);if(!r)return;const o=m.get(b.id)||{id:r.id,item:r.en+' ('+r.zh+')',store:r.store,qty:0,lo:0,hi:0};o.qty+=b.qty;o.lo+=r.price*b.qty;o.hi+=(r.price_max||r.price)*b.qty;m.set(b.id,o)});return [...m.values()].map(o=>({id:o.id,item:o.item,store:o.store,qty:o.qty,price_twd:o.lo===o.hi?String(o.lo):o.lo+'-'+o.hi}))}
// Extra instructions for the planner when the student wants to buy some or all meals ready-made.
export function readyRules(src,{week=false}={}){
  if(src!=='buy'&&src!=='mix')return '';
  const share=src==='buy'?'Every meal is bought ready-made; no cooking at all.':(week?'On each day, buy about half of the meals ready-made and cook the rest (for example buy breakfast and lunch on campus, cook dinner); over the week roughly half the meals are bought.':'Buy about half of the meals ready-made and cook the rest (with 1 meal, cook it unless it is breakfast; with 2 or more, buy at least one and cook at least one). Buy the meals where it saves the most time, usually breakfast or lunch on campus.');
  return `\nREADY-MADE MEALS: meal_source is "${src}". ${share} A bought meal MUST have a "buy" array, for example {"meal":"lunch","name":"Chiayi chicken rice and a tea egg","items":[],"buy":[{"id":"r_chicken_rice","qty":1},{"id":"r_tea_egg","qty":1}],...}. Use only the ready-made ids below. A meal without a buy array counts as cooked and must have items; describing a shop purchase in text without buy is invalid. Its ingredients list what to buy, ${week?'its how says':'its 1-3 steps say'} where to buy it and how to eat or heat it (store microwave or a kettle only), prep_minutes is 0-10${week?'':', and protein, vegetables and staple describe what the food contains'}. Combine items so a lunch or dinner has a protein and a staple (for example a rice ball plus a tea egg), and vegetables when possible; if a bought meal has no vegetables, say so in description and suggest adding fruit or a vegetable side. Do not repeat the same bought item in every meal. The server prices bought meals from this list, so keep approx_cost_twd as a placeholder. Ready-made list (prices from 2026 news reports and store announcements; shops and areas vary): ${readyCatalogText()}. Packaged food can contain allergens that are not in its name: respect the allergies field and tell the student to read the label.`;
}

// Ready-made food a student can buy instead of cooking, with prices from news reports and chain announcements.
// diet: meat (or fillings that usually have meat or fish), vegetarian (eggs or dairy) or vegan.
// kinds: what the item gives a meal (for the meal check). allergens: known or very likely from the item (soy sauce means soy and wheat);
// 'any' = the filling or dish varies by product, so it is never offered to a student with an allergy. Packaged food still needs a label check.
// price_max: the item has a price range (several products or shops).
export const READY_DATE='2026-12-20';
export const READY=[
 {id:'r_onigiri',diet:'meat',names:["Rice ball (onigiri)", "御飯糰", "Cơm nắm onigiri", "Onigiri (boule de riz)", "Onigiri (bola de arroz)"],fill:1,en:'Rice ball (onigiri)',zh:'御飯糰',store:'7-Eleven / FamilyMart',price:30,price_max:35,kinds:['staple'],allergens:['any'],source:'China Times 2025: about NT$30–35 each'},
 {id:'r_tea_egg',diet:'vegetarian',names:["Tea egg", "茶葉蛋", "Trứng luộc trà", "Œuf au thé", "Huevo al té"],fill:0.5,en:'Tea egg',zh:'茶葉蛋',store:'7-Eleven / FamilyMart',price:10,price_max:13,kinds:['protein'],allergens:['egg','soy','wheat'],source:'TVBS Supertaste: 7-Eleven NT$10, FamilyMart NT$13'},
 {id:'r_corn',diet:'vegan',names:["Golden corn cob", "黃金玉米棒", "Bắp ngô vàng", "Épi de maïs doré", "Mazorca de maíz dorado"],fill:1,en:'Golden corn cob',zh:'黃金玉米棒',store:'7-Eleven',price:49,kinds:['staple','vegetables'],allergens:[],source:'UDN 2026-04-15: NT$49'},
 {id:'r_dumplings',diet:'meat',names:["Corn and chicken dumplings", "21Plus 玉米雞肉熟水餃", "Sủi cảo gà ngô", "Raviolis poulet-maïs", "Empanadillas de pollo y maíz"],fill:1,en:'Corn and chicken dumplings',zh:'21Plus 玉米雞肉熟水餃',store:'7-Eleven',price:59,kinds:['staple','protein'],allergens:['wheat','soy'],source:'UDN 2026-04-15: NT$59'},
 {id:'r_fit_box',diet:'meat',names:["Grilled pork and vegetable box", "Simple Fit 嫩烤里肌多彩鮮蔬餐盒", "Hộp cơm thịt heo nướng rau củ", "Boîte porc grillé et légumes", "Caja de cerdo a la plancha con verduras"],fill:2,en:'Grilled pork and vegetable box',zh:'Simple Fit 嫩烤里肌多彩鮮蔬餐盒',store:'7-Eleven',price:99,kinds:['protein','vegetables','staple'],allergens:['soy','wheat'],source:'UDN 2026-04-15: NT$99, vegetables, protein and starch'},
 {id:'r_chicken_rice',diet:'meat',names:["Chiayi-style chicken rice", "21Plus 嘉義風味雞肉飯", "Cơm gà kiểu Gia Nghĩa", "Riz au poulet façon Chiayi", "Arroz con pollo estilo Chiayi"],fill:2,en:'Chiayi-style chicken rice',zh:'21Plus 嘉義風味雞肉飯',store:'7-Eleven',price:99,kinds:['protein','vegetables','staple'],allergens:['egg','soy','wheat'],source:'SETN 2026-09-16: NT$99, chicken, bamboo shoots, fried tofu and a braised egg'},
 {id:'r_bento',diet:'meat',names:["Convenience store bento", "超商便當", "Cơm hộp cửa hàng tiện lợi", "Bento de supérette", "Bento de tienda de conveniencia"],fill:2,en:'Convenience store bento',zh:'超商便當',store:'7-Eleven / FamilyMart',price:99,price_max:129,kinds:['protein','vegetables','staple'],allergens:['any'],source:'SETN 2026-09-16: new bentos NT$99–129'},
 {id:'r_fm_main',diet:'meat',names:["Rice or noodle main dish", "全家 99元主食", "Món chính cơm hoặc mì", "Plat de riz ou de nouilles", "Plato principal de arroz o fideos"],fill:2,en:'Rice or noodle main dish',zh:'全家 99元主食',store:'FamilyMart',price:99,kinds:['protein','staple'],allergens:['any'],source:'UDN 2026-04-29: FamilyMart NT$99 main dishes'},
 {id:'r_cold_noodles',diet:'meat',names:["Cold noodles", "涼麵", "Mì lạnh", "Nouilles froides", "Fideos fríos"],fill:1,en:'Cold noodles',zh:'涼麵',store:'FamilyMart',price:69,kinds:['staple'],allergens:['wheat','sesame','peanut','soy'],source:'UDN 2026-04: FamilyMart, NT$69'},
 {id:'r_egg_crepe',diet:'vegetarian',names:["Egg crepe with filling", "加料蛋餅", "Bánh trứng cuộn có nhân", "Crêpe aux œufs garnie", "Crepe de huevo con relleno"],fill:1,en:'Egg crepe with filling',zh:'加料蛋餅',store:'Breakfast shop',price:40,price_max:45,kinds:['staple','protein'],allergens:['egg','wheat','soy'],source:'TVBS 2026-10: filled egg crepes now NT$40 or more at many shops'},
 {id:'r_lurou',diet:'meat',names:["Braised pork rice with egg and vegetables (small)", "鬍鬚張 小碗飄香滷肉飯", "Cơm thịt kho kèm trứng và rau (bát nhỏ)", "Riz au porc braisé, œuf et légumes (petit)", "Arroz con cerdo guisado, huevo y verduras (pequeño)"],fill:1.5,en:'Braised pork rice with egg and vegetables (small)',zh:'鬍鬚張 小碗飄香滷肉飯',store:'Formosa Chang 鬍鬚張',price:71,kinds:['protein','vegetables','staple'],allergens:['egg','soy','wheat'],source:'Mirror Media 2026-02: NT$71, with egg and vegetables'}
,
 {id:'r_veg_onigiri',diet:'vegetarian',names:["Vegetarian rice ball","植覺生活 鹽水G絲飯糰","Cơm nắm chay","Onigiri végétarien","Onigiri vegetariano"],fill:1,en:'Vegetarian rice ball (mock chicken and bamboo)',zh:'植覺生活 鹽水G絲飯糰',store:'FamilyMart',price:35,kinds:['staple','protein'],allergens:['soy','wheat'],source:'UDN 2026-04-15: FamilyMart vegetarian line, NT$35'},
 {id:'r_tofu_rice',diet:'vegetarian',names:["Thai basil tofu rice","植覺生活 打拋風味豆腐飯","Cơm đậu hũ sốt húng quế Thái","Riz au tofu basilic thaï","Arroz con tofu y albahaca tailandesa"],fill:2,en:'Thai basil tofu rice (vegetarian)',zh:'植覺生活 打拋風味豆腐飯',store:'FamilyMart',price:69,kinds:['protein','staple'],allergens:['soy','wheat'],source:'UDN 2026-04-15: FamilyMart vegetarian line, NT$69'},
 {id:'r_veg_pasta',diet:'vegetarian',names:["Truffle mushroom pasta", "植覺生活 黑松露野菇義大利麵", "Mì Ý nấm truffle chay", "Pâtes aux champignons et truffe", "Pasta de setas con trufa"],fill:1.5,en:'Truffle mushroom pasta (vegetarian)',zh:'植覺生活 黑松露野菇義大利麵',store:'FamilyMart',price:89,kinds:['staple', 'vegetables'],allergens:['milk', 'wheat'],source:'UDN 2026-04-15: FamilyMart vegetarian line, NT$89 (cream sauce)'},
 {id:'r_veg_bagel',diet:'vegetarian',names:["Vegetable omelet cheese bagel", "植覺生活 蔬菜烘蛋起司貝果堡", "Bánh bagel trứng rau phô mai", "Bagel omelette légumes fromage", "Bagel de tortilla de verduras y queso"],fill:1,en:'Vegetable omelet cheese bagel (vegetarian)',zh:'植覺生活 蔬菜烘蛋起司貝果堡',store:'FamilyMart',price:55,kinds:['staple', 'protein', 'vegetables'],allergens:['egg', 'milk', 'wheat'],source:'UDN 2026-04-15: FamilyMart vegetarian line, NT$55'},
 {id:'r_egg_salad',diet:'vegetarian',names:["Thick egg vegetable salad wrap", "植覺生活 厚蛋時蔬握沙拉", "Cuốn salad rau trứng dày", "Salade roulée légumes et omelette", "Ensalada enrollada de huevo y verduras"],fill:1,en:'Thick egg vegetable salad wrap (vegetarian)',zh:'植覺生活 厚蛋時蔬握沙拉',store:'FamilyMart',price:69,kinds:['protein', 'vegetables'],allergens:['egg'],source:'UDN 2026-04-15: FamilyMart vegetarian line, NT$69'},
 {id:'r_banana',diet:'vegan',names:["Banana","香蕉","Chuối","Banane","Plátano"],fill:0.5,side:true,en:'Banana (single)',zh:'香蕉',store:'7-Eleven',price:20,kinds:['fruit'],allergens:[],source:'NOWnews: 7-Eleven sells single bananas for NT$20'},
 {id:'r_peeled_egg',diet:'vegetarian',names:["Peeled braised egg","黃金滷蛋","Trứng kho bóc sẵn","Œuf braisé écalé","Huevo guisado pelado"],fill:0.5,side:true,en:'Peeled braised egg',zh:'黃金滷蛋',store:'7-Eleven',price:18,kinds:['protein'],allergens:['egg','soy','wheat'],source:'NOWnews 2026-05: NT$18, sold in about 1,500 stores'},
 {id:'r_roast_corn',diet:'vegan',names:["Roasted corn (small)","夯番麥","Bắp nướng (nhỏ)","Maïs grillé (petit)","Maíz asado (pequeño)"],fill:1,side:true,en:'Roasted corn (small)',zh:'夯番麥',store:'FamilyMart',price:30,kinds:['staple','vegetables'],allergens:[],source:'FoodNext 2025-04: NT$30, in about 2,700 stores'}
];
export const READY_BY=new Map(READY.map(r=>[r.id,r]));
export const readyCatalogText=()=>READY.map(r=>`${r.id}=${r.en} (${r.zh}, ${r.store}) NT$${r.price}${r.price_max?'-'+r.price_max:''}${r.diet==='meat'?' [has meat]':r.diet==='vegetarian'?' [vegetarian]':' [vegan]'}${r.allergens.includes('any')?' [content varies: never for a student with an allergy]':r.allergens.length?' [contains '+r.allergens.join(', ')+']':''}`).join('; ');
export function cleanBuy(list){return (Array.isArray(list)?list:[]).slice(0,6).map(x=>({id:String(x?.id||''),qty:Math.min(4,Math.max(1,Math.round(Number(x?.qty)||1)))})).filter(x=>READY_BY.has(x.id))}
// Price of a bought meal and the list of what to buy.
export function readyCost(buy){let lo=0,hi=0;buy.forEach(b=>{const r=READY_BY.get(b.id);lo+=r.price*b.qty;hi+=(r.price_max||r.price)*b.qty});return {lo,hi}}
export function readyList(buyLists){const m=new Map();buyLists.flat().forEach(b=>{const r=READY_BY.get(b.id);if(!r)return;const o=m.get(b.id)||{id:r.id,item:r.en+' ('+r.zh+')',store:r.store,qty:0,lo:0,hi:0};o.qty+=b.qty;o.lo+=r.price*b.qty;o.hi+=(r.price_max||r.price)*b.qty;m.set(b.id,o)});return [...m.values()].map(o=>({id:o.id,item:o.item,store:o.store,qty:o.qty,price_twd:o.lo===o.hi?String(o.lo):o.lo+'-'+o.hi}))}
// Extra instructions for the planner when the student wants to buy some or all meals ready-made.
export function readyRules(src,{week=false}={}){
  if(src!=='buy'&&src!=='mix')return '';
  const share=src==='buy'?'Every meal is bought ready-made; no cooking at all.':(week?'On each day, buy about half of the meals ready-made and cook the rest (for example buy breakfast and lunch on campus, cook dinner); over the week roughly half the meals are bought.':'Buy about half of the meals ready-made and cook the rest (with 1 meal, cook it unless it is breakfast; with 2 or more, buy at least one and cook at least one). Buy the meals where it saves the most time, usually breakfast or lunch on campus.');
  return `\nREADY-MADE MEALS: meal_source is "${src}". ${share} A bought meal MUST have a "buy" array, for example {"meal":"lunch","name":"Chiayi chicken rice and a tea egg","items":[],"buy":[{"id":"r_chicken_rice","qty":1},{"id":"r_tea_egg","qty":1}],...}. Use only the ready-made ids below. A meal without a buy array counts as cooked and must have items; describing a shop purchase in text without buy is invalid. A bought meal may add fruit or a drink from the grocery catalog in its items (only banana, apple, soy_milk, milk or greek_yogurt, with grams or ml); these are priced from the grocery list. Anything that is neither in buy nor in items is not priced, so never mention other extra food in the name, description, ingredients or steps of a bought meal: the server names bought meals from their buy list and adds optional extras (fruit, vegetables, more protein) by itself, with real prices. Choose buy items so the meal is filling: a lunch or dinner needs one full meal (a bento or meal box) or two lighter items. ${week?'Its how says':'Its ingredients list what to buy, its 1-3 steps say'} where to buy it (the store named in the list) and how to eat or heat it (store microwave or a kettle only), prep_minutes is 0-10${week?'':', and protein, vegetables and staple describe what the food contains'}. Combine items so a lunch or dinner has a protein and a staple (for example a rice ball plus a tea egg), and vegetables when possible; if a bought meal has no vegetables, say so in description and suggest adding fruit or a vegetable side. Do not repeat the same bought item in every meal. The server prices bought meals from this list, so keep approx_cost_twd as a placeholder. Ready-made list (prices from 2026 news reports and store announcements; shops and areas vary): ${readyCatalogText()}. Packaged food can contain allergens that are not in its name: respect the allergies field and tell the student to read the label.`;
}

// Name of a bought meal, built from what is really bought, in the reply language.
const LANG_I={'English':0,'中文（繁體）':1,'Tiếng Việt':2,'Français':3,'Español':4};
export function readyName(id,lang){const r=READY_BY.get(id);if(!r)return id;return r.names[LANG_I[lang]??0]}
export function boughtName(buy,lang){return buy.map(b=>(b.qty>1?b.qty+' × ':'')+readyName(b.id,lang)).join(' + ')}
const chains=s=>String(s||'').split(' / ').map(x=>x.trim()).filter(Boolean);
export function mealChains(buy){return new Set(buy.flatMap(b=>chains(READY_BY.get(b.id)?.store)))}
export function sideAt(id,set){const r=READY_BY.get(id);return !!r&&chains(r.store).some(c=>set.has(c))}

// The AI sometimes puts ready-made ids in items, or writes buy as a list of ids: move them where they belong.
export function fixBuy(m){
  if(!m||typeof m!=='object')return;
  let buy=Array.isArray(m.buy)?m.buy.map(b=>typeof b==='string'?{id:b,qty:1}:b):[];
  const items=Array.isArray(m.items)?m.items:[];
  const moved=items.filter(i=>i&&READY_BY.has(i.id));
  if(moved.length){buy=buy.concat(moved.map(i=>({id:i.id,qty:Math.max(1,Math.round(Number(i.qty)||1))})));m.items=items.filter(i=>!(i&&READY_BY.has(i.id)))}
  if(buy.length)m.buy=buy;
}
// Drop ready-made items the student must not eat (allergy, diet) from a bought meal when something else remains,
// and the steps that name them.
export function dropUnsafeBuys(m,allow){
  if(!m||!Array.isArray(m.buy)||m.buy.length<2)return;
  removeBuys(m,m.buy.filter(b=>READY_BY.has(b?.id)&&!allow('ready',b.id)));
}
// When the day is over budget, small sides bought next to a full meal (a tea egg next to a bento) go first,
// as long as the meal stays filling. Returns how many NT$ were saved.
export function trimSides(meals,overBy){
  let left=overBy,saved=0;const fillOf=b=>(READY_BY.get(b.id)?.fill||0)*(Number(b.qty)||1);
  for(const m of meals){
    if(left<=0)break;if(!m||!Array.isArray(m.buy)||m.buy.length<2)continue;
    const need=String(m.meal||'').toLowerCase()==='breakfast'?1:1.5;let f=m.buy.reduce((a,b)=>a+fillOf(b),0);
    const main=m.buy.filter(b=>READY_BY.has(b?.id)).sort((a,b)=>READY_BY.get(b.id).fill-READY_BY.get(a.id).fill||READY_BY.get(b.id).price-READY_BY.get(a.id).price)[0];
    // Every item except the main one (a corn cob or a tea egg next to a chicken rice) can go, as long as the meal stays filling.
    const sides=m.buy.filter(b=>b!==main&&READY_BY.has(b?.id)).sort((a,b)=>READY_BY.get(b.id).price*b.qty-READY_BY.get(a.id).price*a.qty),bad=[];
    // A side that is the meal's only protein (tea egg next to a plain rice ball) stays.
    const protOf=b=>(READY_BY.get(b.id)?.kinds||[]).includes('protein'),addonProt=(Array.isArray(m.items)?m.items:[]).some(i=>['soy_milk','milk','greek_yogurt'].includes(i?.id));
    // So does a lunch or dinner side that is the meal's only vegetable (roasted corn next to a rice ball).
    const vegOf=b=>(READY_BY.get(b.id)?.kinds||[]).includes('vegetables'),mainMeal=need>1;
    for(const b of sides){if(left<=0)break;if(f-fillOf(b)<need)continue;if(protOf(b)&&!addonProt&&!m.buy.some(o=>o!==b&&!bad.includes(o)&&protOf(o)))continue;if(mainMeal&&vegOf(b)&&!m.buy.some(o=>o!==b&&!bad.includes(o)&&vegOf(o)))continue;bad.push(b);f-=fillOf(b);const c=READY_BY.get(b.id).price*(Number(b.qty)||1);left-=c;saved+=c}
    removeBuys(m,bad);
  }
  return saved;
}
// Still over budget once the sides are gone: a bought main is swapped for a cheaper ready-made meal that is just as complete
// (it has every food group the old one had) and filling enough for its time, and not already eaten that day.
// The best one that brings the day under budget is chosen, else the cheapest. Returns NT$ saved; names of swapped items go in gone.
export function cheapenBuys(meals,overBy,allow=()=>true,gone=[]){
  let left=overBy,saved=0;
  const mainOf=m=>m.buy.filter(b=>READY_BY.has(b?.id)).sort((a,b)=>READY_BY.get(b.id).fill-READY_BY.get(a.id).fill||READY_BY.get(b.id).price-READY_BY.get(a.id).price)[0];
  const bought=meals.filter(m=>m&&Array.isArray(m.buy)&&m.buy.length&&mainOf(m));
  const used=new Set(bought.map(m=>mainOf(m).id));
  bought.sort((a,b)=>READY_BY.get(mainOf(b).id).price-READY_BY.get(mainOf(a).id).price);
  for(const m of bought){
    if(left<=0)break;const main=mainOf(m),r=READY_BY.get(main.id),need=String(m.meal||'').toLowerCase()==='breakfast'?1:1.5;
    const cands=[...READY_BY.values()].filter(c=>c.id!==r.id&&!used.has(c.id)&&allow('ready',c.id)&&c.fill>=need&&c.price<r.price&&r.kinds.every(k=>c.kinds.includes(k))).sort((a,b)=>b.price-a.price);
    if(!cands.length)continue;
    const pick=cands.find(c=>r.price-c.price>=left)||cands[cands.length-1],cut=(r.price-pick.price)*(Number(main.qty)||1);
    m.buy.push({id:pick.id,qty:1});removeBuys(m,[main]);used.delete(r.id);used.add(pick.id);
    // The AI's words and numbers were about the old meal: the card then shows the new item's name, shop and price only.
    ['description','how','preparation','protein','vegetables','staple'].forEach(k=>{if(k in m)m[k]=''});m.steps=[];m.ingredients=[];delete m.nutrition;
    gone.push(r.en,r.zh,...r.names);left-=cut;saved+=cut;
  }
  return saved;
}
// Ready-made sets for one meal that pass the check: rice, noodles or bread and a protein, filling enough for the time of day, and for lunch
// and dinner vegetables too whenever such a set exists. A set's main item (the most filling one) is not one already eaten that day.
export function comboOptions(slot,allow=()=>true,used=new Set()){
  const need=slot==='breakfast'?1:1.5,items=[...READY_BY.values()].filter(r=>allow('ready',r.id)),out=[];
  // Corn counts as a vegetable side here: every set also has rice, noodles or bread.
  const CORN=new Set(['r_corn','r_roast_corn']),MORNING=new Set(['r_egg_crepe']);
  const add=list=>{if(slot!=='breakfast'&&list.some(r=>MORNING.has(r.id)))return;const fill=list.reduce((a,r)=>a+r.fill,0),k=new Set(list.flatMap(r=>r.kinds));if(fill<need||!list.some(r=>r.kinds.includes('staple')&&!CORN.has(r.id))||!k.has('protein'))return;
    const main=list.slice().sort((a,b)=>b.fill-a.fill||b.price-a.price)[0];if(used.has(main.id))return;
    out.push({buy:list.map(r=>({id:r.id,qty:1})),price:list.reduce((a,r)=>a+r.price,0),veg:k.has('vegetables'),n:list.length,main:main.id})};
  for(let i=0;i<items.length;i++){add([items[i]]);for(let j=i+1;j<items.length;j++){add([items[i],items[j]]);for(let l=j+1;l<items.length;l++)add([items[i],items[j],items[l]])}}
  const veg=out.filter(o=>o.veg);return (slot!=='breakfast'&&veg.length?veg:out).sort((a,b)=>a.price-b.price||a.n-b.n);
}
// Still over budget after the single swaps: each bought meal, most expensive first, becomes the best ready-made set that brings
// the day under budget (or the cheapest set if none does). Returns NT$ saved; names of removed items go in gone.
export function cheapenCombos(meals,overBy,allow=()=>true,gone=[]){
  let left=overBy,saved=0;const cost=m=>m.buy.reduce((a,b)=>a+(READY_BY.get(b.id)?.price||0)*(Number(b.qty)||1),0);
  const mainOf=m=>m.buy.filter(b=>READY_BY.has(b?.id)).map(b=>READY_BY.get(b.id)).sort((a,b)=>b.fill-a.fill||b.price-a.price)[0];
  const bought=meals.filter(m=>m&&Array.isArray(m.buy)&&m.buy.length&&mainOf(m)).sort((a,b)=>cost(b)-cost(a));
  for(const m of bought){if(left<=0)break;const cur=cost(m),used=new Set(meals.filter(x=>x!==m&&Array.isArray(x?.buy)&&x.buy.length&&mainOf(x)).map(x=>mainOf(x).id));
    const opts=comboOptions(String(m.meal||'').toLowerCase(),allow,used).filter(o=>o.price<cur);if(!opts.length)continue;
    const pick=opts.slice().reverse().find(o=>cur-o.price>=left)||opts[0],old=m.buy.map(b=>READY_BY.get(b.id)).filter(Boolean);
    m.buy=pick.buy;old.filter(r=>!pick.buy.some(b=>b.id===r.id)).forEach(r=>gone.push(r.en,r.zh,...r.names));
    ['description','how','preparation','protein','vegetables','staple'].forEach(k=>{if(k in m)m[k]=''});m.steps=[];m.ingredients=[];delete m.nutrition;
    left-=cur-pick.price;saved+=cur-pick.price}
  return saved;
}
// A bought lunch or dinner without vegetables: add the cheapest allowed ready-made vegetable side (roasted corn, a corn cob).
// Other gaps of a bought meal are left to the AI repair. Returns true if it added something.
export function topUpBuy(m,codes,allow=()=>true){if(!m||!Array.isArray(m.buy))return false;let n=0;
  const add=ids=>{const side=ids.find(id=>READY_BY.has(id)&&allow('ready',id)&&!m.buy.some(b=>b.id===id));if(side){m.buy.push({id:side,qty:1});n++}};
  if(codes.includes('no_vegetables'))add(['r_roast_corn','r_corn','r_egg_salad']);
  if(codes.includes('no_protein'))add(['r_tea_egg','r_peeled_egg']);
  if(codes.includes('no_staple'))add(['r_veg_onigiri','r_onigiri']);
  return n>0}
// One day of meals: a bought meal the student must not eat (allergy, diet, dislike), or the same bought dish twice in the day,
// or too little food, becomes another ready-made set at about the same price. Meals with no safe set are left for the check to flag.
export function swapUnsafeBuys(meals,allow=()=>true,seed=0){
  const real=m=>(Array.isArray(m?.buy)?m.buy:[]).filter(b=>READY_BY.has(b?.id)),mainOf=bs=>bs.slice().sort((a,b)=>READY_BY.get(b.id).fill-READY_BY.get(a.id).fill)[0]?.id;
  const used=new Set(),todo=[];let n=0;
  (meals||[]).forEach(m=>{const bs=real(m);if(!bs.length)return;const main=mainOf(bs),need=String(m.meal||'').toLowerCase()==='breakfast'?1:1.5;
    // Too little to be a meal (only a banana, only a corn cob); a drink or fruit from the grocery list counts as half a portion.
    const fill=bs.reduce((a,b)=>a+READY_BY.get(b.id).fill*(Number(b.qty)||1),0)+(Array.isArray(m.items)&&m.items.length?0.5:0),small=fill<need||(bs.every(b=>READY_BY.get(b.id).side));
    if(!allow('ready',main)||used.has(main)||small)todo.push(m);else used.add(main)});
  todo.forEach(m=>{const bs=real(m),was=bs.reduce((a,b)=>a+READY_BY.get(b.id).price*(Number(b.qty)||1),0),opts=comboOptions(String(m.meal||'').toLowerCase(),allow,used).filter(o=>o.price<=was+20).sort((a,b)=>Math.abs(a.price-was)-Math.abs(b.price-was)||a.n-b.n).slice(0,3);
    const o=opts[seed%Math.max(1,opts.length)]||comboOptions(String(m.meal||'').toLowerCase(),allow,used)[0];if(!o)return;
    m.buy=o.buy.map(b=>({...b}));m.items=[];m.bought=true;['description','how','preparation','protein','vegetables','staple'].forEach(k=>{if(k in m)m[k]=''});m.steps=[];m.ingredients=[];delete m.nutrition;delete m.prep_minutes;used.add(o.main);n++});
  return n;
}
// Half cook / half buy and the AI still cooked everything: the server turns that meal into a bought ready-made meal
// (protein and staple, vegetables when possible, filling enough, within maxPrice when it can). Returns true if it did.
export function makeBought(m,allow=()=>true,maxPrice=99,usedIds=new Set()){
  if(!m||typeof m!=='object')return false;const need=String(m.meal||'').toLowerCase()==='breakfast'?1:1.5;
  const ok=[...READY_BY.values()].filter(c=>allow('ready',c.id)&&c.fill>=need&&!usedIds.has(c.id)&&c.kinds.includes('protein')&&c.kinds.includes('staple'));
  if(!ok.length)return false;
  const full=ok.filter(c=>c.kinds.includes('vegetables')),pool=full.length?full:ok,fit=pool.filter(c=>c.price<=maxPrice).sort((a,b)=>b.price-a.price);
  const pick=fit[0]||pool.slice().sort((a,b)=>a.price-b.price)[0];
  m.buy=[{id:pick.id,qty:1}];m.items=[];m.bought=true;
  ['description','how','preparation','protein','vegetables','staple'].forEach(k=>{if(k in m)m[k]=''});m.steps=[];m.ingredients=[];delete m.nutrition;delete m.prep_minutes;
  return true;
}
// The cheapest ready-made items the student may eat, with their shop price, for budget repairs.
export function cheapReady(allow=()=>true){const all=[...READY_BY.values()].filter(r=>allow('ready',r.id)).sort((a,b)=>a.price-b.price),f=r=>`${r.id} (${r.en}${r.fill>=1?'':', a side'}) NT$${r.price}`;return [...all.filter(r=>r.fill>=1).slice(0,6),...all.filter(r=>r.fill<1).slice(0,2)].map(f).join(', ')}
// A bought meal cannot cost less than its cheapest filling choice; budget targets below that are not asked for.
export function readyFloor(slot,allow=()=>true){const ok=[...READY_BY.values()].filter(r=>allow('ready',r.id)&&r.fill>=(String(slot).toLowerCase()==='breakfast'?1:1.5));return ok.length?Math.min(...ok.map(r=>r.price)):60}
// Drops sentences that name any of these items (used when an item is taken out of a meal).
export function withoutNames(text,names){if(typeof text!=='string')return text;const low=names.map(x=>String(x).toLowerCase()).filter(x=>x.length>=2);return text.split(/(?<=[.!?。！？])\s*/).filter(t=>!low.some(n=>t.toLowerCase().includes(n))).join(text.includes('。')?'':' ').trim()}
function removeBuys(m,bad){
  const good=m.buy.filter(b=>!bad.includes(b));
  if(!bad.length||!good.length)return;
  const names=bad.flatMap(b=>{const r=READY_BY.get(b.id);return [r.en,r.zh,...r.names].map(x=>String(x).toLowerCase()).filter(x=>x.length>=2)});
  const keep=t=>!names.some(n=>String(t).toLowerCase().includes(n));
  m.buy=good;if(Array.isArray(m.steps))m.steps=m.steps.filter(keep);if(Array.isArray(m.ingredients))m.ingredients=m.ingredients.filter(keep);
  ['how','description','preparation'].forEach(k=>{if(typeof m[k]==='string')m[k]=m[k].split(/(?<=[.!?。！？])\s*/).filter(keep).join(' ')});
  ['protein','vegetables','staple'].forEach(k=>{if(typeof m[k]==='string'&&!keep(m[k]))m[k]=''});
}

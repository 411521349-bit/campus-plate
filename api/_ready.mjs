// Ready-made food a student can buy instead of cooking.
// Sources: 7-Eleven's own food list (price, kcal), FamilyMart's food safety site (kcal, protein, fat, carbs, allergens, vegetarian type) and
// set-meal page (what is on sale now), and news reports or shop pages where the chains publish no price. "source" says which one.
// diet: meat (or fillings that usually have meat or fish), vegetarian (eggs or dairy) or vegan.
// kinds: what the item gives a meal (for the meal check).
// allergens: the exact list on FamilyMart's food safety site, or a plain single food (corn, banana, sweet potato, soy milk).
// 'any' = the full label is not published or the product varies, so it is never offered to a student with an allergy.
// price_max: the item has a price range (several products or shops). nut: [kcal, protein g, fat g, carbs g] of one item; only kcal when the shop publishes no more.
// web: product name in 7-Eleven's list, checked every week by scripts/update-prices.mjs. code: FamilyMart product number, for checking by hand
// (its site refuses automatic readers): https://foodsafety.family.com.tw/Web_FFD_2022/
import {LIVE} from './_live_prices.mjs';
export const READY_DATE='2026-12-29';
const L=LIVE.ready?.items||{};
const LIST=[
 {id:'r_onigiri',diet:'meat',names:["Rice ball (onigiri)", "御飯糰", "Cơm nắm onigiri", "Onigiri (boule de riz)", "Onigiri (bola de arroz)"],fill:1,en:'Rice ball (onigiri)',zh:'御飯糰',store:'7-Eleven / FamilyMart',price:30,price_max:39,nut:[215],kinds:['staple'],allergens:['any'],source:'7-Eleven food list 2026-12-29: most triangle rice balls NT$25–42, about 170–310 kcal'},
 {id:'r_tea_egg',diet:'vegetarian',names:["Tea egg", "茶葉蛋", "Trứng luộc trà", "Œuf au thé", "Huevo al té"],fill:0.5,en:'Tea egg',zh:'茶葉蛋',store:'7-Eleven / FamilyMart',price:10,price_max:13,nut:[70,6.4,4.5,1],kinds:['protein'],allergens:['egg','soy','wheat'],source:'TVBS Supertaste: 7-Eleven NT$10, FamilyMart NT$13. Allergens: New Taipei food registry'},
 {id:'r_corn',diet:'vegan',names:["Golden corn cob", "黃金玉米棒", "Bắp ngô vàng", "Épi de maïs doré", "Mazorca de maíz dorado"],fill:1,en:'Golden corn cob',zh:'黃金玉米棒',store:'7-Eleven',price:49,web:'黃金玉米棒',nut:[264],kinds:['staple','vegetables'],allergens:[],source:'7-Eleven food list 2026-12-29: NT$49, 264 kcal'},
 {id:'r_dumplings',diet:'meat',names:["Corn and chicken dumplings", "21Plus 玉米雞肉熟水餃", "Sủi cảo gà ngô", "Raviolis poulet-maïs", "Empanadillas de pollo y maíz"],fill:1,en:'Corn and chicken dumplings',zh:'21Plus 玉米雞肉熟水餃',store:'7-Eleven',price:59,web:'21Plus玉米雞肉熟水餃',kinds:['staple','protein'],allergens:['any'],source:'7-Eleven food list 2026-12-29: NT$59'},
 {id:'r_fit_box',diet:'meat',names:["Grilled pork and vegetable box", "嫩烤里肌多彩便當", "Hộp cơm thịt heo nướng rau củ", "Boîte porc grillé et légumes", "Caja de cerdo a la plancha con verduras"],fill:2,en:'Grilled pork and vegetable box',zh:'嫩烤里肌多彩便當',store:'7-Eleven',price:99,web:'嫩烤里肌多彩便當',kinds:['protein','vegetables','staple'],allergens:['any'],source:'7-Eleven food list 2026-12-29: NT$99'},
 {id:'r_garlic_box',diet:'meat',names:["Garlic roast chicken and vegetable box", "香蒜烤雞鮮蔬餐盒", "Hộp gà nướng tỏi và rau", "Boîte poulet rôti à l'ail et légumes", "Caja de pollo asado al ajo con verduras"],fill:1.5,en:'Garlic roast chicken and vegetable box',zh:'香蒜烤雞鮮蔬餐盒',store:'7-Eleven',price:99,web:'香蒜烤雞鮮蔬餐盒',nut:[374],kinds:['protein','vegetables','staple'],allergens:['any'],source:'7-Eleven food list 2026-12-29: NT$99, 374 kcal'},
 {id:'r_chicken_rice',diet:'meat',names:["Chiayi-style chicken rice", "21Plus 嘉義風味雞肉飯", "Cơm gà kiểu Gia Nghĩa", "Riz au poulet façon Chiayi", "Arroz con pollo estilo Chiayi"],fill:2,en:'Chiayi-style chicken rice',zh:'21Plus 嘉義風味雞肉飯',store:'7-Eleven',price:99,web:'21Plus嘉義風味雞肉飯',nut:[639],kinds:['protein','vegetables','staple'],allergens:['any'],source:'7-Eleven food list 2026-12-29: NT$99, 639 kcal'},
 {id:'r_bento',diet:'meat',names:["Convenience store bento", "超商便當", "Cơm hộp cửa hàng tiện lợi", "Bento de supérette", "Bento de tienda de conveniencia"],fill:2,en:'Convenience store bento',zh:'超商便當',store:'7-Eleven / FamilyMart',price:99,price_max:129,kinds:['protein','vegetables','staple'],allergens:['any'],source:'7-Eleven food list 2026-12-29: most bentos NT$89–129'},
 {id:'r_fm_main',diet:'meat',names:["Rice or noodle main dish", "全家 99元主食", "Món chính cơm hoặc mì", "Plat de riz ou de nouilles", "Plato principal de arroz o fideos"],fill:2,en:'Rice or noodle main dish',zh:'全家 99元主食',store:'FamilyMart',price:99,price_max:109,kinds:['protein','staple'],allergens:['any'],source:'FamilyMart new products 2026-12: rice and noodle dishes NT$89–109'},
 {id:'r_cold_noodles',diet:'meat',names:["Cold sesame noodles", "大滿足麻醬涼麵", "Mì lạnh sốt mè", "Nouilles froides au sésame", "Fideos fríos con sésamo"],fill:1.5,en:'Cold sesame noodles',zh:'大滿足麻醬涼麵',store:'FamilyMart',price:69,code:'0789570',nut:[741,19.4,33.7,90.5],kinds:['staple'],allergens:['wheat','sesame','peanut','soy','egg'],source:'ETtoday 2026-04-13: NT$69. FamilyMart food safety site: 741 kcal, allergens'},
 {id:'r_spicy_noodles',diet:'vegetarian',names:["Spicy cold noodles", "大滿足香辣涼麵", "Mì lạnh cay", "Nouilles froides épicées", "Fideos fríos picantes"],fill:1.5,en:'Spicy cold noodles (vegetarian)',zh:'大滿足香辣涼麵',store:'FamilyMart',price:69,code:'0789566',nut:[667,19,26.6,87.4],kinds:['staple'],allergens:['wheat','sesame','peanut','soy','egg'],source:'ETtoday 2026-04-13: NT$69. FamilyMart food safety site: 667 kcal, vegetarian with egg, onion and garlic, allergens'},
 {id:'r_egg_crepe',diet:'vegetarian',names:["Egg crepe with filling", "加料蛋餅", "Bánh trứng cuộn có nhân", "Crêpe aux œufs garnie", "Crepe de huevo con relleno"],fill:1,en:'Egg crepe with filling',zh:'加料蛋餅',store:'Breakfast shop',price:40,price_max:45,kinds:['staple','protein'],allergens:['any'],source:'TVBS 2026-10: filled egg crepes now NT$40 or more at many shops'},
 {id:'r_lurou',diet:'meat',names:["Braised pork rice with egg and vegetables (small)", "鬍鬚張 小碗飄香滷肉飯", "Cơm thịt kho kèm trứng và rau (bát nhỏ)", "Riz au porc braisé, œuf et légumes (petit)", "Arroz con cerdo guisado, huevo y verduras (pequeño)"],fill:1.5,en:'Braised pork rice with egg and vegetables (small)',zh:'鬍鬚張 小碗飄香滷肉飯',store:'Formosa Chang 鬍鬚張',price:71,kinds:['protein','vegetables','staple'],allergens:['any'],source:'Mirror Media 2026-02: NT$71, with egg and vegetables'},
 {id:'r_vegan_sesame',diet:'vegan',names:["Vegan sesame rice ball", "芝麻香鬆飯糰", "Cơm nắm mè thuần chay", "Onigiri végan au sésame", "Onigiri vegano de sésamo"],fill:1,en:'Vegan sesame rice ball',zh:'植覺生活 芝麻香鬆飯糰',store:'FamilyMart',price:35,code:'1080915',nut:[229,5.6,6,38.1],kinds:['staple'],allergens:['sesame','wheat','soy'],source:'NT$35 in shopper reports; on sale in FamilyMart\'s set-meal list, 2026-12-23. FamilyMart food safety site: 229 kcal, pure vegetarian (全素), allergens'},
 {id:'r_vegan_mushroom',diet:'vegan',names:["Vegan three-cup mushroom rice ball", "三杯醬爆菇菇飯糰", "Cơm nắm nấm tam bôi thuần chay", "Onigiri végan aux champignons", "Onigiri vegano de setas"],fill:1,en:'Vegan three-cup mushroom rice ball',zh:'植覺生活 三杯醬爆菇菇飯糰',store:'FamilyMart',price:35,code:'1197299',nut:[162,4.2,1.8,32.2],kinds:['staple'],allergens:['sesame','wheat','soy'],source:'NT$35 (vegetarian food page, 2025-10); on sale in FamilyMart\'s set-meal list, 2026-12-23. FamilyMart food safety site: 162 kcal, pure vegetarian (全素), allergens'},
 {id:'r_veg_sandwich',diet:'vegan',names:["Vegan vegetable sandwich", "好多菜三明治", "Bánh mì kẹp rau thuần chay", "Sandwich végan aux légumes", "Sándwich vegano de verduras"],fill:0.5,en:'Vegan vegetable sandwich',zh:'植覺生活 好多菜三明治',store:'FamilyMart',price:45,code:'1540494',nut:[154,5.2,6,19.8],kinds:['staple','vegetables'],allergens:['wheat','soy'],source:'Commercial Times 2025-11-20: NT$45. FamilyMart food safety site: 154 kcal, pure vegetarian (全素), allergens'},
 {id:'r_curry',diet:'vegan',names:["Vegan coconut curry rice", "陽明春天南洋咖哩燴飯", "Cơm cà ri dừa thuần chay", "Riz au curry coco végan", "Arroz al curry de coco vegano"],fill:2,en:'Vegan coconut curry rice with tofu skin and vegetables',zh:'天素地蔬 陽明春天南洋咖哩燴飯',store:'7-Eleven',price:89,web:'陽明春天南洋咖哩燴飯',nut:[653],kinds:['protein','vegetables','staple'],allergens:['any'],source:'7-Eleven food list 2026-12-29: NT$89, 653 kcal, tofu skin and vegetables; vegan per shopper reports'},
 {id:'r_tofu_noodles',diet:'vegan',names:["Vegan spicy tofu noodles", "陽明春天香辣豆腐拌麵", "Mì trộn đậu hũ cay thuần chay", "Nouilles végan au tofu épicé", "Fideos veganos con tofu picante"],fill:1.5,en:'Vegan spicy tofu noodles',zh:'天素地蔬 陽明春天香辣豆腐拌麵',store:'7-Eleven',price:89,web:'陽明春天香辣豆腐拌麵',nut:[470],kinds:['protein','staple'],allergens:['any'],source:'7-Eleven food list 2026-12-29: NT$89, 470 kcal; no egg, milk, onion or garlic (vegetarian food page, 2026-05)'},
 {id:'r_veg_pasta',diet:'vegetarian',names:["Truffle mushroom pasta", "植覺生活 黑松露野菇義大利麵", "Mì Ý nấm truffle chay", "Pâtes aux champignons et truffe", "Pasta de setas con trufa"],fill:0.75,en:'Truffle mushroom pasta (vegetarian)',zh:'植覺生活 黑松露野菇義大利麵',store:'FamilyMart',price:89,code:'1494786',nut:[202,7.4,5,31.5],kinds:['staple','vegetables'],allergens:['milk','wheat','soy'],source:'UDN 2026-04-15: NT$89. FamilyMart food safety site: 202 kcal, vegetarian with milk, allergens'},
 {id:'r_truffle_bagel',diet:'vegetarian',names:["Truffle mushroom, cheese and egg bagel", "松露蕈菇起司蛋貝果堡", "Bánh bagel trứng phô mai nấm truffle", "Bagel œuf, fromage et champignons truffés", "Bagel de huevo, queso y setas con trufa"],fill:1,en:'Truffle mushroom, cheese and egg bagel (vegetarian)',zh:'松露蕈菇起司蛋貝果堡',store:'FamilyMart',price:55,code:'1625543',nut:[398,17.1,15.9,46.5],kinds:['staple','protein'],allergens:['egg','milk','wheat','soy'],source:'NT$55 since 2026-08; on sale in FamilyMart\'s set-meal list, 2026-12-23. FamilyMart food safety site: 398 kcal, vegetarian with egg and milk, allergens'},
 {id:'r_truffle_risotto',diet:'vegetarian',names:["Truffle mushroom risotto (frozen)", "桂冠松露野菇燉飯", "Cơm risotto nấm truffle (đông lạnh)", "Risotto aux champignons et truffe (surgelé)", "Risotto de setas con trufa (congelado)"],fill:1.5,en:'Truffle mushroom risotto (frozen, vegetarian)',zh:'桂冠 松露野菇燉飯',store:'FamilyMart',price:85,code:'0875795',nut:[415,7.1,12.1,69.1],kinds:['staple','vegetables'],allergens:['milk'],source:'List price NT$85 (Carrefour Taiwan). FamilyMart food safety site: 415 kcal, vegetarian with milk, onion and garlic, allergens: milk only'},
 {id:'r_sweet_potato',diet:'vegan',names:["Baked sweet potato", "夯番薯／現蒸地瓜", "Khoai lang nướng", "Patate douce rôtie", "Boniato asado"],fill:1,en:'Baked sweet potato',zh:'夯番薯／現蒸地瓜',store:'7-Eleven / FamilyMart',price:30,price_max:50,nut:[205,2,0.3,47],kinds:['staple'],allergens:[],source:'By weight. 7-Eleven food list 2026-12-29: NT$25–50; FamilyMart set-meal list 2026-12-23: NT$30–65'},
 {id:'r_banana',diet:'vegan',names:["Banana","香蕉","Chuối","Banane","Plátano"],fill:0.5,side:true,en:'Banana (single)',zh:'香蕉',store:'7-Eleven',price:20,nut:[95,1.7,0.1,24],kinds:['fruit'],allergens:[],source:'7-Eleven food list 2026-12-29: single banana NT$20'},
 {id:'r_soy_milk',diet:'vegan',names:["Unsweetened soy milk (400 ml)","統一陽光無加糖高纖豆漿 400ml","Sữa đậu nành không đường (400 ml)","Lait de soja non sucré (400 ml)","Leche de soja sin azúcar (400 ml)"],fill:0.5,side:true,en:'Unsweetened soy milk (400 ml)',zh:'統一陽光無加糖高纖豆漿 400ml',store:'7-Eleven / FamilyMart',price:25,nut:[140,13.6,7.6,3],kinds:['protein'],allergens:['soy'],source:'NT$25 in convenience stores (shopper reports 2026-04 and 2026-05), 3.4 g protein per 100 ml'},
 {id:'r_salt_chicken',diet:'meat',names:["Lightly salted chicken breast","益活雞嫩雞胸 甘味湖鹽","Ức gà muối nhạt ăn liền","Blanc de poulet légèrement salé","Pechuga de pollo ligeramente salada"],fill:0.5,side:true,en:'Lightly salted chicken breast (ready to eat)',zh:'益活雞嫩雞胸 甘味湖鹽',store:'FamilyMart',price:69,code:'1538231',nut:[110,22.3,1.5,1.7],kinds:['protein'],allergens:['soy'],source:'NT$69 (FamilyMart shop on Uber Eats). FamilyMart food safety site: 110 kcal, 22 g protein, allergens: soy only'},
 {id:'r_salt_egg',diet:'vegetarian',names:["Soft-boiled eggs with rock salt (2)","岩鹽溫泉蛋 2入","Trứng lòng đào muối (2 quả)","Œufs mollets au sel (2)","Huevos pasados por agua con sal (2)"],fill:0.5,side:true,en:'Soft-boiled eggs with rock salt (pack of 2)',zh:'岩鹽溫泉蛋 2入',store:'FamilyMart',price:49,price_max:55,code:'1513314',nut:[125,11,8.2,1.4],kinds:['protein'],allergens:['egg'],source:'FamilyMart soft eggs in packs of 2 sell for about NT$49 (this one not confirmed). FamilyMart food safety site: 125 kcal, allergens: egg only'},
 {id:'r_green_veg',diet:'vegan',names:["Braised mixed vegetables","植覺生活 小滷青蔬","Rau củ kho nhẹ","Légumes braisés","Verduras guisadas"],fill:0.5,side:true,en:'Braised mixed vegetables',zh:'植覺生活 小滷青蔬',store:'FamilyMart',price:49,code:'0753791',nut:[45,2,0.7,7.7],kinds:['vegetables'],allergens:['wheat','soy'],source:'NT$49 (shopper video, 2025-05). FamilyMart food safety site: 45 kcal, pure vegetarian (全素), allergens'},
 {id:'r_peeled_egg',diet:'vegetarian',names:["Peeled braised egg","黃金滷蛋","Trứng kho bóc sẵn","Œuf braisé écalé","Huevo guisado pelado"],fill:0.5,side:true,en:'Peeled braised egg',zh:'黃金滷蛋',store:'7-Eleven',price:18,nut:[75,6.4,4.5,1.5],kinds:['protein'],allergens:['any'],source:'NOWnews 2026-05: NT$18, sold in about 1,500 stores'},
 {id:'r_roast_corn',diet:'vegan',names:["Roasted corn (small)","夯番麥","Bắp nướng (nhỏ)","Maïs grillé (petit)","Maíz asado (pequeño)"],fill:1,side:true,en:'Roasted corn (small)',zh:'夯番麥',store:'FamilyMart',price:30,nut:[95,3,1.5,18],kinds:['staple','vegetables'],allergens:[],source:'FamilyMart set-meal list 2026-12-23: NT$30, roasted without sauce'}
];
// No longer on the shops' own pages (December 2026). Kept only so that menus saved earlier still show and add up; never offered again.
const RETIRED=[
 {id:'r_veg_onigiri',diet:'vegetarian',names:["Vegetarian rice ball","植覺生活 鹽水G絲飯糰","Cơm nắm chay","Onigiri végétarien","Onigiri vegetariano"],fill:1,en:'Vegetarian rice ball (mock chicken and bamboo)',zh:'植覺生活 鹽水G絲飯糰',store:'FamilyMart',price:35,kinds:['staple','protein'],allergens:['any'],source:'UDN 2026-04-15: NT$35'},
 {id:'r_tofu_rice',diet:'vegetarian',names:["Thai basil tofu rice","植覺生活 打拋風味豆腐飯","Cơm đậu hũ sốt húng quế Thái","Riz au tofu basilic thaï","Arroz con tofu y albahaca tailandesa"],fill:2,en:'Thai basil tofu rice (vegetarian)',zh:'植覺生活 打拋風味豆腐飯',store:'FamilyMart',price:69,kinds:['protein','staple'],allergens:['any'],source:'UDN 2026-04-15: NT$69'},
 {id:'r_veg_bagel',diet:'vegetarian',names:["Vegetable omelet cheese bagel", "植覺生活 蔬菜烘蛋起司貝果堡", "Bánh bagel trứng rau phô mai", "Bagel omelette légumes fromage", "Bagel de tortilla de verduras y queso"],fill:1,en:'Vegetable omelet cheese bagel (vegetarian)',zh:'植覺生活 蔬菜烘蛋起司貝果堡',store:'FamilyMart',price:55,kinds:['staple','protein','vegetables'],allergens:['any'],source:'UDN 2026-04-15: NT$55'},
 {id:'r_egg_salad',diet:'vegetarian',names:["Thick egg vegetable salad wrap", "植覺生活 厚蛋時蔬握沙拉", "Cuốn salad rau trứng dày", "Salade roulée légumes et omelette", "Ensalada enrollada de huevo y verduras"],fill:1,en:'Thick egg vegetable salad wrap (vegetarian)',zh:'植覺生活 厚蛋時蔬握沙拉',store:'FamilyMart',price:69,kinds:['protein','vegetables'],allergens:['any'],source:'UDN 2026-04-15: NT$69'}
].map(r=>({...r,off:true}));
// This week's check of 7-Eleven's own list: a new price or kcal, and items that are gone.
LIST.forEach(r=>{const x=L[r.id];if(!x)return;if(x.price>0){r.price=x.price;if(r.price_max&&r.price_max<r.price)delete r.price_max}if(x.kcal>0&&r.nut)r.nut=r.nut.length>1&&Math.abs(x.kcal-r.nut[0])>r.nut[0]*0.05?[x.kcal]:[x.kcal,...r.nut.slice(1)];if(x.off)r.off=true});
// READY: what can be offered now. READY_BY also knows items that are gone.
export const READY=LIST.filter(r=>!r.off);
export const TRACKED=LIST.filter(r=>r.web).map(r=>({id:r.id,web:r.web,price:r.price}));
export const READY_BY=new Map([...LIST,...RETIRED].map(r=>[r.id,r]));
// Calories (and protein, carbs, fat when every item has them) of what is bought, or null when an item has no figure.
export function readyNutrition(buy){let k=0,p=0,f=0,c=0,full=true;for(const b of buy){const n=READY_BY.get(b.id)?.nut;if(!n)return null;k+=n[0]*b.qty;if(n.length<4){full=false;continue}p+=n[1]*b.qty;f+=n[2]*b.qty;c+=n[3]*b.qty}
  return buy.length?{calories:Math.round(k),...(full?{protein_g:Math.round(p),carbs_g:Math.round(c),fat_g:Math.round(f)}:{})}:null}
export const readyCatalogText=()=>READY.map(r=>`${r.id}=${r.en} (${r.zh}, ${r.store}) NT$${r.price}${r.price_max?'-'+r.price_max:''}${r.diet==='meat'?' [has meat]':r.diet==='vegetarian'?' [vegetarian]':' [vegan]'}${r.allergens.includes('any')?' [content varies: never for a student with an allergy]':r.allergens.length?' [contains '+r.allergens.join(', ')+']':''}`).join('; ');
export function cleanBuy(list){return (Array.isArray(list)?list:[]).slice(0,6).map(x=>({id:String(x?.id||''),qty:Math.min(4,Math.max(1,Math.round(Number(x?.qty)||1)))})).filter(x=>READY_BY.has(x.id))}
// Price of a bought meal and the list of what to buy.
export function readyCost(buy){let lo=0,hi=0;buy.forEach(b=>{const r=READY_BY.get(b.id);lo+=r.price*b.qty;hi+=(r.price_max||r.price)*b.qty});return {lo,hi}}
export function readyList(buyLists){const m=new Map();buyLists.flat().forEach(b=>{const r=READY_BY.get(b.id);if(!r)return;const o=m.get(b.id)||{id:r.id,item:r.en+' ('+r.zh+')',store:r.store,qty:0,lo:0,hi:0};o.qty+=b.qty;o.lo+=r.price*b.qty;o.hi+=(r.price_max||r.price)*b.qty;m.set(b.id,o)});return [...m.values()].map(o=>({id:o.id,item:o.item,store:o.store,qty:o.qty,price_twd:o.lo===o.hi?String(o.lo):o.lo+'-'+o.hi}))}
// Extra instructions for the planner when the student wants to buy some or all meals ready-made.
export function readyRules(src,{week=false}={}){
  if(src!=='buy'&&src!=='mix')return '';
  const share=src==='buy'?'Every meal is bought ready-made; no cooking at all.':(week?'On each day, buy about half of the meals ready-made and cook the rest (for example buy breakfast and lunch on campus, cook dinner); over the week roughly half the meals are bought.':'Buy about half of the meals ready-made and cook the rest (with 1 meal, cook it unless it is breakfast; with 2 or more, buy at least one and cook at least one). Buy the meals where it saves the most time, usually breakfast or lunch on campus.');
  return `\nREADY-MADE MEALS: meal_source is "${src}". ${share} A bought meal MUST have a "buy" array, for example {"meal":"lunch","name":"Chiayi chicken rice and a tea egg","items":[],"buy":[{"id":"r_chicken_rice","qty":1},{"id":"r_tea_egg","qty":1}],...}. Use only the ready-made ids below. A meal without a buy array counts as cooked and must have items; describing a shop purchase in text without buy is invalid. A bought meal may add fruit or a drink from the grocery catalog in its items (only banana, apple, soy_milk, milk or greek_yogurt, with grams or ml); these are priced from the grocery list. Anything that is neither in buy nor in items is not priced, so never mention other extra food in the name, description, ingredients or steps of a bought meal: the server names bought meals from their buy list and adds optional extras (fruit, vegetables, more protein) by itself, with real prices. Choose buy items so the meal is filling: a lunch or dinner needs one full meal (a bento or meal box) or two lighter items. ${week?'Its how says':'Its ingredients list what to buy, its 1-3 steps say'} where to buy it (the store named in the list) and how to eat or heat it (store microwave or a kettle only), prep_minutes is 0-10${week?'':', and protein, vegetables and staple describe what the food contains'}. Combine items so a lunch or dinner has a protein and a staple (for example a rice ball plus a tea egg, or for a vegan a vegan rice ball plus soy milk), and vegetables when possible; if a bought meal has no vegetables, say so in description and suggest adding fruit or a vegetable side. Do not repeat the same bought item in every meal. The server prices bought meals from this list, so keep approx_cost_twd as a placeholder. Ready-made list (prices from the shops' own pages and news reports, checked December 2026; shops and areas vary): ${readyCatalogText()}. Packaged food can contain allergens that are not in its name: respect the allergies field and tell the student to read the label.`;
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
// The main item of a bought meal: rice, noodles or bread before corn, eggs and drinks, then the most filling, then the dearest.
const CORN=new Set(['r_corn','r_roast_corn']);
const rank=r=>(r.kinds.includes('staple')&&!CORN.has(r.id)?10:0)+r.fill,byMain=(a,b)=>rank(b)-rank(a)||b.price-a.price;
// When the day is over budget, small sides bought next to a full meal (a tea egg next to a bento) go first,
// as long as the meal stays filling. Returns how many NT$ were saved.
export function trimSides(meals,overBy){
  let left=overBy,saved=0;const fillOf=b=>(READY_BY.get(b.id)?.fill||0)*(Number(b.qty)||1);
  for(const m of meals){
    if(left<=0)break;if(!m||!Array.isArray(m.buy)||m.buy.length<2)continue;
    const need=String(m.meal||'').toLowerCase()==='breakfast'?1:1.5;let f=m.buy.reduce((a,b)=>a+fillOf(b),0);
    const main=m.buy.filter(b=>READY_BY.has(b?.id)).sort((a,b)=>byMain(READY_BY.get(a.id),READY_BY.get(b.id)))[0];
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
  const mainOf=m=>m.buy.filter(b=>READY_BY.has(b?.id)).sort((a,b)=>byMain(READY_BY.get(a.id),READY_BY.get(b.id)))[0];
  const bought=meals.filter(m=>m&&Array.isArray(m.buy)&&m.buy.length&&mainOf(m));
  const used=new Set(bought.map(m=>mainOf(m).id));
  bought.sort((a,b)=>READY_BY.get(mainOf(b).id).price-READY_BY.get(mainOf(a).id).price);
  for(const m of bought){
    if(left<=0)break;const main=mainOf(m),r=READY_BY.get(main.id),need=String(m.meal||'').toLowerCase()==='breakfast'?1:1.5;
    const cands=[...READY].filter(c=>c.id!==r.id&&!CORN.has(c.id)&&!m.buy.some(b=>b.id===c.id)&&!used.has(c.id)&&allow('ready',c.id)&&c.fill>=need&&c.price<r.price&&r.kinds.every(k=>c.kinds.includes(k))).sort((a,b)=>b.price-a.price);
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
  const need=slot==='breakfast'?1:1.5,items=[...READY].filter(r=>allow('ready',r.id)),out=[];
  // Corn counts as a vegetable side here: every set also has rice, noodles or bread.
  const MORNING=new Set(['r_egg_crepe']);
  // At lunch and dinner a sweet potato is the staple only when no rice, noodles or bread fits (a wheat allergy). One shop per meal when possible.
  const LIGHT='r_sweet_potato',oneShop=l=>{const [a,...o]=l.map(r=>new Set(chains(r.store)));return [...a].some(c=>o.every(x=>x.has(c)))};
  const add=list=>{if(slot!=='breakfast'&&list.some(r=>MORNING.has(r.id)))return;const fill=list.reduce((a,r)=>a+r.fill,0),k=new Set(list.flatMap(r=>r.kinds));if(fill<need||list.every(r=>r.nut)&&list.reduce((a,r)=>a+r.nut[0],0)<(slot==='breakfast'?200:320)||!list.some(r=>r.kinds.includes('staple')&&!CORN.has(r.id))||!k.has('protein'))return;
    // The rice, noodles or bread names the meal; corn, eggs and drinks come after it.
    const main=list.slice().sort(byMain)[0];if(used.has(main.id))return;
    out.push({buy:[main,...list.filter(r=>r!==main)].map(r=>({id:r.id,qty:1})),price:list.reduce((a,r)=>a+r.price,0),veg:k.has('vegetables'),n:list.length,main:main.id,one:oneShop(list),single:list.filter(r=>r.kinds.includes('staple')&&!CORN.has(r.id)).length<2,light:slot!=='breakfast'&&!list.some(r=>r.kinds.includes('staple')&&!CORN.has(r.id)&&r.id!==LIGHT)})};
  for(let i=0;i<items.length;i++){add([items[i]]);for(let j=i+1;j<items.length;j++){add([items[i],items[j]]);for(let l=j+1;l<items.length;l++)add([items[i],items[j],items[l]])}}
  const prefer=(l,f)=>{const x=l.filter(f);return x.length?x:l};let best=prefer(out,o=>!o.light);if(slot!=='breakfast')best=prefer(best,o=>o.veg);best=prefer(prefer(best,o=>o.single),o=>o.one);
  return best.sort((a,b)=>a.price-b.price||a.n-b.n);
}
// Still over budget after the single swaps: each bought meal, most expensive first, becomes the best ready-made set that brings
// the day under budget (or the cheapest set if none does). Returns NT$ saved; names of removed items go in gone.
export function cheapenCombos(meals,overBy,allow=()=>true,gone=[]){
  let left=overBy,saved=0;const cost=m=>m.buy.reduce((a,b)=>a+(READY_BY.get(b.id)?.price||0)*(Number(b.qty)||1),0);
  const mainOf=m=>m.buy.filter(b=>READY_BY.has(b?.id)).map(b=>READY_BY.get(b.id)).sort(byMain)[0];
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
  if(codes.includes('no_vegetables'))add(['r_roast_corn','r_corn','r_green_veg']);
  if(codes.includes('no_protein'))add(['r_tea_egg','r_peeled_egg','r_soy_milk','r_salt_egg','r_salt_chicken']);
  if(codes.includes('no_staple'))add(['r_onigiri','r_vegan_mushroom','r_vegan_sesame','r_sweet_potato']);
  return n>0}
// One day of meals: a bought meal the student must not eat (allergy, diet, dislike), or the same bought dish twice in the day,
// or too little food, becomes another ready-made set at about the same price. Meals with no safe set are left for the check to flag.
export function swapUnsafeBuys(meals,allow=()=>true,seed=0){
  const real=m=>(Array.isArray(m?.buy)?m.buy:[]).filter(b=>READY_BY.has(b?.id)),mainOf=bs=>bs.slice().sort((a,b)=>byMain(READY_BY.get(a.id),READY_BY.get(b.id)))[0]?.id;
  const used=new Set(),todo=[];let n=0;
  (meals||[]).forEach(m=>{const bs=real(m);if(!bs.length)return;const main=mainOf(bs),need=String(m.meal||'').toLowerCase()==='breakfast'?1:1.5;
    // Too little to be a meal (only a banana, only a corn cob); a drink or fruit from the grocery list counts as half a portion.
    const fill=bs.reduce((a,b)=>a+READY_BY.get(b.id).fill*(Number(b.qty)||1),0)+(Array.isArray(m.items)&&m.items.length?0.5:0),small=fill<need||(bs.every(b=>READY_BY.get(b.id).side));
    if(!allow('ready',main)||used.has(main)||small)todo.push(m);else used.add(main)});
  todo.forEach(m=>{const bs=real(m),was=bs.reduce((a,b)=>a+READY_BY.get(b.id).price*(Number(b.qty)||1),0),opts=comboOptions(String(m.meal||'').toLowerCase(),allow,used).filter(o=>o.price<=was+20).sort((a,b)=>Math.abs(a.price-was)-Math.abs(b.price-was)||a.n-b.n).slice(0,3);
    const slot=String(m.meal||'').toLowerCase();
    // Nothing left that is new today: the breakfast food again rather than something the student must not eat, then anything safe.
    const dayMains=new Set((meals||[]).filter(x=>x!==m&&String(x.meal||'').toLowerCase()!=='breakfast').map(x=>mainOf(real(x))).filter(Boolean)),unsafe=bs.some(b=>!allow('ready',b.id));
    const o=opts[seed%Math.max(1,opts.length)]||comboOptions(slot,allow,used)[0]||(unsafe?comboOptions(slot,allow,dayMains)[0]||comboOptions(slot,allow)[0]:null);if(!o)return;
    m.buy=o.buy.map(b=>({...b}));m.items=[];m.bought=true;['description','how','preparation','protein','vegetables','staple'].forEach(k=>{if(k in m)m[k]=''});m.steps=[];m.ingredients=[];delete m.nutrition;delete m.prep_minutes;used.add(o.main);n++});
  return n;
}
// Half cook / half buy and the AI still cooked everything: the server turns that meal into a bought ready-made meal
// (protein and staple, vegetables when possible, filling enough, within maxPrice when it can). Returns true if it did.
export function makeBought(m,allow=()=>true,maxPrice=99,usedIds=new Set()){
  if(!m||typeof m!=='object')return false;const need=String(m.meal||'').toLowerCase()==='breakfast'?1:1.5;
  const ok=[...READY].filter(c=>allow('ready',c.id)&&c.fill>=need&&!usedIds.has(c.id)&&c.kinds.includes('protein')&&c.kinds.includes('staple'));
  // No single item is a whole meal for this student (a vegan with an allergy): a set of two or three from one shop.
  // The same for a lunch or dinner when no single item left has vegetables (a vegan who already has the curry rice).
  const full=ok.filter(c=>c.kinds.includes('vegetables'));
  if(!ok.length||need>1&&!full.length){const slot=need===1?'breakfast':'lunch',o=comboOptions(slot,allow,usedIds)[0]||comboOptions(slot,allow,new Set([...usedIds].filter(id=>id!=='r_sweet_potato')))[0];if(o){setBought(m,o.buy.map(b=>({...b})));return true}if(!ok.length)return false}
  const pool=full.length?full:ok,fit=pool.filter(c=>c.price<=maxPrice).sort((a,b)=>b.price-a.price);
  const pick=fit[0]||pool.slice().sort((a,b)=>a.price-b.price)[0];
  setBought(m,[{id:pick.id,qty:1}]);
  return true;
}
function setBought(m,buy){m.buy=buy;m.items=[];m.bought=true;['description','how','preparation','protein','vegetables','staple'].forEach(k=>{if(k in m)m[k]=''});m.steps=[];m.ingredients=[];delete m.nutrition;delete m.prep_minutes}
// The cheapest ready-made items the student may eat, with their shop price, for budget repairs.
export function cheapReady(allow=()=>true){const all=[...READY].filter(r=>allow('ready',r.id)).sort((a,b)=>a.price-b.price),f=r=>`${r.id} (${r.en}${r.fill>=1?'':', a side'}) NT$${r.price}`;return [...all.filter(r=>r.fill>=1).slice(0,6),...all.filter(r=>r.fill<1).slice(0,2)].map(f).join(', ')}
// A bought meal cannot cost less than its cheapest filling choice; budget targets below that are not asked for.
export function readyFloor(slot,allow=()=>true){const ok=[...READY].filter(r=>allow('ready',r.id)&&r.fill>=(String(slot).toLowerCase()==='breakfast'?1:1.5));return ok.length?Math.min(...ok.map(r=>r.price)):60}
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

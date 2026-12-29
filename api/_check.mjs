// Server-side meal check. The AI is told the rules; this code checks the answer against them
// (complete meals, real portions, no repeats, allergies and dislikes) so a bad answer can be retried or flagged.
import {INGREDIENTS,cleanItems} from './_ingredients.mjs';
import {READY_BY,comboOptions} from './_ready.mjs';
import {NAMES_VI_FR_ES} from './_names.mjs';
const BY=new Map(INGREDIENTS.map(i=>[i.id,i]));
const MIN_G={breakfast:200,lunch:350,dinner:350};
const CJK=/[\u3400-\u9fff]/;
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
// A keyword matches as a whole word in Latin scripts (Vietnamese diacritics included) and as a substring in Chinese.
const wordRe=kw=>CJK.test(kw)?new RegExp(esc(kw),'giu'):new RegExp('(?<![\\p{L}\\p{N}])'+esc(kw)+'(?![\\p{L}\\p{N}])','giu');
// "egg-free", "no peanuts", "without milk", "không trứng", "無蛋", "sin huevo" do not count as containing it.
// Mentions of the allergy itself ("egg allergy", "allergic to eggs", "對蛋過敏", "dị ứng trứng") do not count either.
const negRe=kw=>{const k=esc(kw);return new RegExp('(?:(?<![\\p{L}])(?:no|without|free of|free from|sans|sin|không có|không chứa|không gồm|không kèm|không thêm|không dùng|không|bỏ)\\s+'+k+')|(?:'+k+'[\\s-]*(?:free|allergy|allergies|allergic|intolerance))|(?:allerg(?:y|ies|ic)\\s+(?:to\\s+)?'+k+')|(?:(?<![\\p{L}])(?:no|without|free of|free from|sans|sin|không có|không chứa|không gồm|không kèm|không thêm|không dùng|không|bỏ)\\s+[\\p{L}-]+(?:\\s+[\\p{L}-]+)?\\s+(?:and|or|nor|và|hoặc|hay|et|ou|ni|y|o)\\s+'+k+')|(?:(?:無|不含|免|不加|去|對)'+k+')|(?:(?:無|不含|免|不加|不放)[\\u3400-\\u9fff]{1,3}(?:和|或|與|跟|及|、)'+k+')|(?:'+k+'\\s*過敏)|(?:dị ứng\\s+(?:với\\s+)?'+k+')|(?:alergia\\s+(?:al|a la|a los|a las|a)\\s+'+k+')|(?:allergi(?:e|que|ques)\\s+(?:aux|au|à la|à l\'|à)\\s*'+k+')','giu')};

// Note: the catalog's tofu is egg tofu (中華雞蛋豆腐), so it counts for egg as well as soy.
const ALLERGENS={
 egg:{words:['egg','eggs','omelet','omelette','蛋','trứng','œuf','œufs','oeuf','oeufs','huevo','huevos'],ids:['eggs','eggs_premium','noodles_egg','tofu'],skip:['蛋白質','蛋白质','高蛋白','eggplant','eggplants']},
 milk:{words:['milk','dairy','cheese','butter','cream','yogurt','yoghurt','whey','lactose','奶','乳','起司','優格','優酪','sữa','phô mai','lait','fromage','beurre','crème','yaourt','leche','queso','mantequilla','nata','yogur','lácteos'],ids:['milk','greek_yogurt'],
  skip:['soy milk','soya milk','almond milk','oat milk','coconut milk','rice milk','coconut cream','peanut butter','lait de soja','lait de coco','leche de soja','leche de coco','sữa đậu nành','sữa hạt','sữa dừa','豆漿','豆奶','豆乳','椰奶','乳酸']},
 soy:{words:['soy','soya','soybean','soybeans','tofu','edamame','miso','tempeh','soy sauce','黃豆','大豆','豆腐','豆漿','豆干','醬油','味噌','毛豆','豆皮','đậu nành','đậu phụ','đậu hũ','nước tương','xì dầu','tàu hũ','soja'],ids:['tofu','firm_tofu','soy_milk','soy_sauce','edamame'],skip:[]},
 wheat:{words:['wheat','gluten','flour','bread','toast','noodle','noodles','pasta','spaghetti','udon','ramen','dumpling','dumplings','bun','buns','soy sauce','seitan','couscous','barley','小麥','麩質','麵','吐司','饅頭','包子','醬油','餃子','lúa mì','bột mì','mì','bánh mì','nước tương','blé','farine','pain','pâtes','nouilles','trigo','harina','pan','fideos'],ids:['bread','pasta','noodles_egg','noodles_thin','soy_sauce'],
  skip:['gluten-free soy sauce','gluten free soy sauce','tamari','無麩質醬油','nước tương không gluten','nước tương không chứa gluten','sauce soja sans gluten','salsa de soja sin gluten','salsa de soya sin gluten','rice noodle','rice noodles','rice vermicelli','米粉','bún','pan-fried','pan fried','pan-seared','pan seared','pan-fry','pan fry']},
 peanut:{words:['peanut','peanuts','groundnut','groundnuts','satay','沙茶','花生','đậu phộng','cacahuète','cacahuètes','arachide','arachides','cacahuete','cacahuetes','maní'],ids:[],skip:[]},
 tree_nut:{words:['nut','nuts','tree nut','tree nuts','almond','almonds','walnut','walnuts','cashew','cashews','pistachio','pistachios','hazelnut','hazelnuts','pecan','pecans','macadamia','堅果','杏仁','核桃','腰果','開心果','榛果','hạt điều','óc chó','hạnh nhân','hạt dẻ','noix','amande','amandes','noisette','noisettes','cajou','pistache','nuez','nueces','almendra','almendras','anacardo','anacardos','avellana','avellanas','pistacho','pistachos'],ids:[],skip:['noix de coco','coconut','nutmeg']},
 fish:{words:['kimchi','kim chi','泡菜','沙茶','bonito','dashi','fish','salmon','tuna','cod','tilapia','mackerel','sardine','sardines','anchovy','anchovies','fish sauce','魚','鮭','鮪','鯛','鯖','cá','nước mắm','poisson','saumon','thon','cabillaud','pescado','salmón','atún','bacalao'],ids:['salmon','fish_fillet'],skip:['vegan kimchi','素泡菜','台式泡菜','cá nhân','cá tính','魷魚','章魚','鱿鱼']},
 shellfish:{words:['kimchi','kim chi','泡菜','沙茶','蠔','xo sauce','xo醬','shellfish','shrimp','shrimps','prawn','prawns','crab','lobster','clam','clams','oyster','oysters','mussel','mussels','scallop','scallops','squid','octopus','蝦','蟹','貝','蛤','蚵','牡蠣','魷','章魚','tôm','cua','ghẹ','sò','hến','nghêu','hàu','mực','bạch tuộc','crevette','crevettes','crabe','homard','moule','moules','huître','huîtres','calmar','camarón','camarones','gamba','gambas','langostino','langostinos','cangrejo','mejillón','mejillones','almeja','almejas','ostra','ostras','calamar','calamares'],ids:['shrimp'],skip:['貝果','vegan kimchi','素泡菜','台式泡菜','素蠔油','蠔菇','king oyster','oyster mushroom','oyster mushrooms','pleurote','pleurotes','杏鮑菇','秀珍菇','seta de ostra','setas de ostra','gírgola']},
 sesame:{words:['sesame','tahini','沙茶','芝麻','麻油','麻醬','mè','vừng','sésame','sésamo','ajonjolí'],ids:[],skip:[]}
};
// Words people use for a whole group in the allergies box.
const GROUP_WORDS={fish:['seafood','海鮮','hải sản','fruits de mer','marisco','mariscos'],shellfish:['seafood','海鮮','hải sản','fruits de mer','marisco','mariscos','甲殼'],tree_nut:['hạt'],milk:['lactose']};
const COMPILED=Object.fromEntries(Object.entries(ALLERGENS).map(([k,a])=>[k,{...a,re:a.words.map(w=>[wordRe(w),negRe(w)])}]));
const has=(text,re)=>{re.lastIndex=0;return re.test(text)};
// Chinese phrases that name an allergen without the food being there: "無蛋奶" (no egg or milk), "豬肉蛋白" (pork protein, not egg white).
const ZH_NOT=/(?:無|无|不含|沒有|没有|不加|不使用|免)(?:蛋奶|奶蛋|蛋(?:類)?[、與和及或]奶(?:類)?|奶(?:類)?[、與和及或]蛋(?:類)?)|(?:肉|魚肉|優質|植物性?|動物性?|大豆|黃豆|豆類|豐富|完整)蛋白(?!質)/g;
function strip(text,a){let t=' '+text.toLowerCase().replace(ZH_NOT,' ')+' ';a.skip.forEach(s=>{t=t.split(s.toLowerCase()).join(' ')});a.re.forEach(([,neg])=>{t=t.replace(neg,' ')});return t}
// Split on punctuation only: a dish name such as "egg pancake with soy milk and banana" stays one phrase.
const terms=s=>String(s||'').toLowerCase().split(/[,，、;；/\n]/).map(x=>x.trim().replace(/^(?:no|avoid|không ăn|không|tránh|不吃|不要)\s+/,'')).filter(x=>x.length>=2&&x.length<=60);

// Which allergens (and extra raw words) the student listed.
export function parseAllergies(text){
  const low=' '+String(text||'').toLowerCase()+' ',keys=new Set(),known=[];
  for(const [k,a] of Object.entries(COMPILED)){if(a.re.some(([re])=>has(low,re))||(GROUP_WORDS[k]||[]).some(w=>has(low,wordRe(w))))keys.add(k)}
  Object.values(GROUP_WORDS).flat().forEach(w=>known.push(w));Object.values(ALLERGENS).forEach(a=>a.words.forEach(w=>known.push(w)));
  const custom=terms(text).filter(t=>!known.some(w=>t===w||has(' '+t+' ',wordRe(w))));
  return {keys:[...keys],custom};
}
function mealText(m){
  const items=(Array.isArray(m.items)?m.items:[]).map(i=>{const c=BY.get(i?.id);return c?c.en+' '+c.zh:String(i?.name||'')}).concat((Array.isArray(m.buy)?m.buy:[]).map(b=>{const r=READY_BY.get(b?.id);return r?r.en+' '+r.zh:''}));
  return [m.name,m.description,m.protein,m.vegetables,m.staple,m.preparation,m.how,...(Array.isArray(m.ingredients)?m.ingredients:[]),...(Array.isArray(m.steps)?m.steps:[]),...items].filter(Boolean).join(' \n ');
}
function allergyHits(m,parsed){
  const text=mealText(m),ids=new Set((Array.isArray(m.items)?m.items:[]).map(i=>i?.id)),tags=new Set((Array.isArray(m.buy)?m.buy:[]).flatMap(b=>READY_BY.get(b?.id)?.allergens||[])),hits=[];
  parsed.keys.forEach(k=>{const a=COMPILED[k];if(a.ids.some(id=>ids.has(id))||tags.has(k)||tags.has('any')){hits.push(k);return}const t=strip(text,a);if(a.re.some(([re])=>has(t,re)))hits.push(k)});
  parsed.custom.forEach(w=>{const t=strip(text,{skip:[],re:[[null,negRe(w)]]});if(tags.has('any')||has(t,wordRe(w)))hits.push(w)});
  return hits;
}
function wordHits(m,list){const text=mealText(m);return list.filter(w=>{const t=strip(text,{skip:[],re:[[null,negRe(w)]]});return has(t,wordRe(w))})}

// What a named (non-catalog) item is, from its name.
const KINDS={
 protein:/chicken|pork|beef|lamb|mutton|duck|fish|salmon|tuna|cod|mackerel|tilapia|shrimp|prawn|squid|clam|oyster|crab|egg|tofu|tempeh|bean curd|edamame|beans?\b|lentil|chickpea|ham\b|bacon|sausage|meatball|雞|豬|牛|羊|鴨|魚|鮭|鮪|蝦|魷|蛤|蚵|蟹|蛋|豆腐|豆干|毛豆|香腸|火腿|thịt|gà|heo|lợn|bò|cá|tôm|mực|trứng|đậu phụ|đậu hũ|poulet|porc|bœuf|boeuf|poisson|crevette|œuf|oeuf|pollo|cerdo|ternera|pescado|camarón|gamba|huevo/i,
 vegetables:/cabbage|bok choy|choy|greens|lettuce|spinach|kale|broccoli|cauliflower|carrot|tomato|cucumber|onion|scallion|leek|pepper|eggplant|zucchini|squash|pumpkin|mushroom|sprout|corn|peas\b|okra|celery|radish|daikon|bamboo|seaweed|kelp|asparagus|green bean|water spinach|菜|花椰|蘿蔔|番茄|黃瓜|洋蔥|蔥|椒|茄子|瓜|菇|豆芽|玉米|芹|筍|海帶|rau|cải|cà chua|cà rốt|dưa|hành|nấm|giá đỗ|légume|chou|épinard|tomate|carotte|champignon|verdura|espinaca|zanahoria|cebolla|seta/i,
 staple:/rice|noodle|bread|toast|\bbuns?\b|pasta|spaghetti|udon|ramen|vermicelli|potato|oat|tortilla|wrap\b|dumpling|congee|porridge|bagel|飯|米|麵|粉|饅頭|包子|吐司|地瓜|馬鈴薯|燕麥|粥|cơm|gạo|mì|bún|phở|bánh mì|khoai|cháo|riz|pâtes|pain|nouilles|arroz|fideos|patata/i
};
function kinds(it){
  const c=BY.get(it.id),out=new Set();
  if(c){if(c.id==='potato'||c.id==='sweet_potato'){out.add('staple');return out}const k={Meat:'protein',Seafood:'protein','Dairy & Eggs':'protein',Vegetables:'vegetables',Staples:'staple'}[c.cat];if(k)out.add(k);return out}
  const n=String(it.name||'');
  // Red beans and mung beans are a staple in Taiwan's food guide, not a protein.
  if(/red beans?|mung beans?|adzuki|紅豆|红豆|綠豆|绿豆|đậu đỏ|đậu xanh|haricots? rouges?|frijoles? rojos?|judías? rojas?/i.test(n)&&!/tofu|豆腐|豆干|soy|黃豆|黑豆/i.test(n)){out.add('staple');return out}
  if(/黑豆|黃豆|黄豆|大豆|天貝|鷹嘴豆|扁豆|豆皮|豆包|素雞|đậu đen|đậu gà|lentilles?|pois chiches|garbanzos?|lentejas?|soybeans?|black soy/i.test(n))out.add('protein');
  for(const [k,re] of Object.entries(KINDS))if(re.test(n))out.add(k);
  return out;
}
const norm=s=>String(s||'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
// The same dish written two ways ("Stir-fried chicken with broccoli and rice" / "Stir-fried Chicken, Broccoli and Rice") counts as a repeat:
// the signature is the sorted set of words without small words. Short names (under 3 words left) are compared by name only.
const SMALL=new Set(['with','and','or','in','on','of','the','a','an','over','served','side','plus','style','simple','easy','quick','homemade','home','taiwanese','classic','fresh','steamed','rice','white','brown','bowl','set','meal','和','配','佐','加','與','及','飯','白飯','套餐','de','con','y','el','la','les','le','et','au','aux','à','avec','sur','và','với','cơm']);
// Chinese names: the dish is what comes before the sides (麻婆豆腐配白飯 / 麻婆豆腐佐炒青菜 are the same dish).
function zhCore(name){const t=String(name||'').trim();if(!/[\u4e00-\u9fff]/.test(t))return '';const c=t.split(/搭配|配|佐|附|加|與|和|及|\+|＋|、|，|,/)[0].replace(/[\s（）()]/g,'');return c.length>=3?'zh:'+c:''}
function dishSig(name){const w=[...new Set(norm(name).split(' ').filter(x=>x&&!SMALL.has(x)).map(x=>x.replace(/(?<=[a-z]{3})(es|s)$/,'')))].sort();return w.length>=3?'sig:'+w.join(' '):''}
// Check a list of meals. strict = full meals expected (no pantry/fridge mode). avoid = names that must not come back (replace flow).
// Stove cooking words, and appliances that allow them.
const STOVE=/\bfr(y|ied|ies|ying)\b|stir[- ]?fr|saut[eé]|\bpan\b|pan-fr|\bwok\b|\bsear(s|ed|ing)?\b|炒|煎|炸|chiên|xào|rán|áp chảo|poêl|frit|freír|frito|saltead|plancha/i;
const STOVE_OK=/induction|stove|skillet|hot ?plate|\bgas\b|\bwok\b|\bpan\b|\bpans\b|電磁爐|瓦斯|爐|平底鍋|炒鍋|bếp|chảo|plaque|cuisinière|gazinière|réchaud|poêle|cocina|fogón|estufa|sartén|sarten|hornilla|hornalla|parrilla/i;
// "Air-fried" food made in an air fryer is not stove cooking.
const AIRFRY=/air[- ]?fr(y|ied|ying|yer)|氣炸|chiên không dầu|nồi chiên không dầu|friteuse à air|freidora de aire/gi;
// Other appliances a recipe may ask for; flagged when the student listed appliances and this one is not among them.
const TOOLS={rice_cooker:/rice[- ]?cooker|電鍋|電子鍋|nồi cơm|cuiseur à riz|arrocera/i,oven:/\boven\b|烤箱|lò nướng|au four|horno/i,air_fryer:/air[- ]?fr(y|ied|ying|yer)|氣炸|chiên không dầu|friteuse à air|freidora de aire/i};
// Foods that must be cooked before eating (for "No cooking" plans).
const COOK_IDS=new Set(['lentils','edamame','chicken_breast','chicken_thigh','chicken_wings','pork_loin','pork_belly','ground_pork','beef','ground_beef','salmon','shrimp','fish_fillet','eggs','eggs_premium','white_rice','brown_rice','pasta','noodles_egg','noodles_thin','potato','sweet_potato','spinach','broccoli','mushroom','bok_choy','daikon','loofah','enoki','king_oyster','pumpkin']);
// Diet: meat and fish, and (for vegan) eggs and dairy.
const MEAT_IDS=new Set(['chicken_breast','chicken_thigh','chicken_wings','pork_loin','pork_belly','ground_pork','beef','ground_beef','salmon','shrimp','fish_fillet']);
const ANIMAL_IDS=new Set(['eggs','eggs_premium','noodles_egg','tofu','milk','greek_yogurt']);
const MEAT_WORDS=['chicken','pork','beef','lamb','mutton','duck','fish','salmon','tuna','cod','mackerel','tilapia','shrimp','prawn','squid','clam','oyster','crab','ham','bacon','sausage','meatball','meat','雞','豬','牛','羊','鴨','魚','鮭','鮪','蝦','魷','蛤','蚵','蟹','香腸','火腿','肉','thịt','gà','heo','lợn','bò','tôm','mực','poulet','porc','bœuf','boeuf','poisson','crevette','jambon','viande','pollo','cerdo','ternera','pescado','camarón','gamba','jamón','atún','carne'].map(wordRe);
const VEGAN_WORDS=['egg','eggs','omelet','omelette','milk','cheese','butter','yogurt','蛋','奶','起司','優格','trứng','sữa bò','phô mai','œuf','oeuf','lait','fromage','huevo','leche','queso','yogur'].map(wordRe);
export function dietOf(text){const t=String(text||'');if(/vegan|純素|全素|thuần chay|végétalien|végane|vegano/i.test(t))return 'vegan';if(/vegetarian|素食|蛋奶素|ăn chay|\bchay\b|végétarien|vegetariano/i.test(t))return 'vegetarian';return ''}
function dietHit(m,diet){
  if(!diet)return false;const ids=(Array.isArray(m.items)?m.items:[]).map(i=>i?.id),buy=(Array.isArray(m.buy)?m.buy:[]).map(b=>READY_BY.get(b?.id)).filter(Boolean);
  if(ids.some(id=>MEAT_IDS.has(id))||buy.some(r=>r.diet==='meat'))return true;
  // A bought meal is exactly its ready-made items (each has a known diet), so its words ("mock chicken") are not checked.
  if(buy.length&&buy.length===(Array.isArray(m.buy)?m.buy.length:0))return diet==='vegan'&&(ids.some(id=>ANIMAL_IDS.has(id))||buy.some(r=>r.diet!=='vegan'));
  // Chinese mock meat (素肉, 素雞...) and "vegetarian ..." names are not meat.
  // 雞蛋 (egg), 牛奶 (milk), 牛蒡 (burdock), 牛油果 (avocado), 牛肝菌 (porcini) and 魚腥草 contain a meat character but are not meat.
  const text=' '+mealText(m).replace(ZH_NOT,' ').replace(/蛋白質|蛋白质|高蛋白|雞蛋|鸡蛋|牛奶|牛乳|牛蒡|牛油果|牛肝菌|魚腥草|鴨蛋|鸭蛋/g,' ').replace(/素[\u3400-\u9fff]{0,3}/g,' ').replace(/(vegetarian|vegan|plant-based|chay|végétarien|vegetariano|mock|faux|imitation|meatless)\s+\S+/gi,' ').toLowerCase()+' ';
  if(MEAT_WORDS.some(re=>has(text,re)))return true;
  if(diet==='vegan'){if(ids.some(id=>ANIMAL_IDS.has(id))||buy.some(r=>r.diet!=='vegan'))return true;const t2=text.replace(/soy milk|sữa đậu nành|豆漿|豆奶|lait de soja|leche de soja|peanut butter/gi,' ');if(VEGAN_WORDS.some(re=>has(t2,re)))return true}
  return false;
}
// Vietnamese, French and Spanish names of each item, so a dislike written as "cerdo" or "thịt heo" also rules out pork.
const ALT_NAMES=new Map();Object.entries(NAMES_VI_FR_ES).forEach(([n,id])=>ALT_NAMES.set(id,(ALT_NAMES.get(id)||'')+' '+n));
const DISLIKE_GROUPS=[[/pork|豬|猪|cerdo|porc|\bheo\b|lợn/i,['pork_loin','pork_belly','ground_pork']],[/beef|牛肉|ternera|\bres\b|bœuf|boeuf|\bbò\b/i,['beef','ground_beef']],[/chicken|雞|鸡|pollo|poulet|\bgà\b/i,['chicken_breast','chicken_thigh','chicken_wings']],[/fish|魚|鱼|pescado|poisson|\bcá\b/i,['fish_fillet','salmon']],[/shrimp|蝦|虾|camar[oó]n|gamba|crevette|\btôm\b/i,['shrimp']]];
// Which items the student can be offered as optional extras (allergies, diet and dislikes respected).
export function makeAllow({allergies='',diet='',dislikes=''}={}){
  const parsed=parseAllergies(allergies),keys=parsed.keys,d=dietOf(diet),dis=terms(dislikes),anyAllergy=keys.length||parsed.custom.length;
  const bad=new Set(keys.flatMap(k=>COMPILED[k].ids));
  // A disliked meat in any language ("thịt heo", "cerdo", "豬肉") rules out every cut of it.
  dis.forEach(w=>DISLIKE_GROUPS.forEach(([re,ids])=>{if(re.test(w))ids.forEach(id=>bad.add(id))}));
  return (type,id)=>{
    if(type==='ready'){const r=READY_BY.get(id);if(!r||r.off)return false;if(r.allergens.some(a=>keys.includes(a)||(a==='any'&&anyAllergy)))return false;if(d==='vegan'&&r.diet!=='vegan')return false;if(d==='vegetarian'&&r.diet==='meat')return false;return !dis.some(w=>has(' '+(r.en+' '+r.zh+' '+(r.names||[]).join(' ')).toLowerCase()+' ',wordRe(w)))}
    const c=BY.get(id);if(!c||bad.has(id))return false;if(d&&MEAT_IDS.has(id))return false;if(d==='vegan'&&ANIMAL_IDS.has(id))return false;
    return !dis.some(w=>has(' '+(c.en+' '+c.zh+' '+(ALT_NAMES.get(id)||'')).toLowerCase()+' ',wordRe(w)));
  };
}
const SLOTS=[['breakfast',/breakfast|早餐|早飯|早點|bữa sáng|^sáng$|petit[- ]?d[ée]jeuner|desayuno/i],['lunch',/lunch|午餐|午飯|中餐|bữa trưa|^trưa$|d[ée]jeuner|almuerzo|comida/i],['dinner',/dinner|supper|晚餐|晚飯|bữa tối|^tối$|d[îi]ner|cena/i]];
// The AI sometimes translates the meal field ("almuerzo", "午餐"); the page needs breakfast, lunch or dinner.
export function normSlot(v){const t=String(v||'').trim();for(const [k,re] of SLOTS)if(re.test(t))return k;return t.toLowerCase()}
const BOUGHT_WORDS=/7-?eleven|family ?mart|全家|超商|便利商店|convenience|breakfast shop|早餐店|ready-made|cửa hàng tiện lợi|tiệm|mua (sẵn|ở|tại)|supérette|tienda/i;
export function checkMeals(meals,{allergies='',dislikes='',strict=true,avoid='',appliances='',source='cook',diet='',time=''}={}){
  const app=String(appliances||'').trim(),noStove=app.length>0&&!STOVE_OK.test(app),hasAir=TOOLS.air_fryer.test(app),missing=app?Object.entries(TOOLS).filter(([,re])=>!re.test(app)).map(([k])=>k):[];
  const d=dietOf(diet),noCook=/no cooking/i.test(String(time||'')),limit=/15/.test(String(time||''))?15:/30/.test(String(time||''))?30:0;
  const parsed=parseAllergies(allergies),dis=terms(dislikes),seen=new Set(norm(avoid).length?String(avoid).split(',').map(norm).filter(Boolean):[]),out=[];
  meals.forEach((m,i)=>{
    const codes=[],slot=String(m?.meal||'').toLowerCase(),items=cleanItems(m?.items),buy=(Array.isArray(m?.buy)?m.buy:[]).filter(b=>READY_BY.has(b?.id));
    if(buy.length){const k=new Set(buy.flatMap(b=>READY_BY.get(b.id).kinds));items.forEach(it=>kinds(it).forEach(x=>k.add(x)));if(slot==='lunch'||slot==='dinner'){if(!k.has('protein'))codes.push('no_protein');if(!k.has('vegetables'))codes.push('no_vegetables');if(!k.has('staple'))codes.push('no_staple')}else if(slot==='breakfast'&&!k.has('protein'))codes.push('no_protein')}
    else if(!items.length)codes.push('no_items');
    else if(strict){
      const k=new Set();items.forEach(it=>kinds(it).forEach(x=>k.add(x)));
      if(slot==='lunch'||slot==='dinner'){if(!k.has('protein'))codes.push('no_protein');if(!k.has('vegetables'))codes.push('no_vegetables');if(!k.has('staple'))codes.push('no_staple')}
      else if(slot==='breakfast'&&(!k.has('protein')||items.length<2))codes.push('no_protein');
      const g=items.reduce((a,x)=>a+x.g,0);if(g<0.6*(MIN_G[slot]||300))codes.push('too_small');
    }
    const n=norm(m?.name),sig=dishSig(m?.name),core=zhCore(m?.name);if(n&&(seen.has(n)||(sig&&seen.has(sig))||(core&&seen.has(core)))&&!buy.length)codes.push('repeat');if(n){seen.add(n);if(sig)seen.add(sig);if(core)seen.add(core)}
    if(source==='buy'&&!buy.length)codes.push('not_bought');
    if(!buy.length){
      const text=mealText(m||{}),t2=hasAir?text.replace(AIRFRY,' '):text;
      if(noStove&&STOVE.test(t2))codes.push('needs_stove');
      if(missing.some(k=>TOOLS[k].test(text)))codes.push('needs_tool');
      if(noCook&&items.some(it=>COOK_IDS.has(it.id)))codes.push('needs_cooking');
      const pm=Number(m?.prep_minutes);if(limit&&pm>limit+Math.max(5,Math.round(limit/3)))codes.push('too_slow');
    }
    if(d&&dietHit(m||{},d))codes.push(d==='vegan'?'not_vegan':'not_vegetarian');
    const ah=allergyHits(m||{},parsed),dh=wordHits(m||{},dis);if(ah.length)codes.push('allergy');if(dh.length)codes.push('dislike');
    if(codes.length)out.push({index:i,codes,allergy:ah,dislike:dh});
  });
  // Half cook, half buy: at least one meal must really be bought from the ready-made list.
  if(source==='mix'&&(d!=='vegan'||canBuy({diet,allergies,dislikes}))&&meals.length>=2&&!meals.some(m=>Array.isArray(m?.buy)&&m.buy.some(b=>READY_BY.has(b?.id)))){
    let i=meals.findIndex(m=>!cleanItems(m?.items).length);if(i<0)i=meals.findIndex(m=>BOUGHT_WORDS.test(mealText(m||{})));if(i<0)i=meals.findIndex(m=>String(m?.meal||'').toLowerCase()==='lunch');if(i<0)i=Math.max(0,meals.findIndex(m=>String(m?.meal||'').toLowerCase()==='breakfast'));
    const o=out.find(x=>x.index===i);if(o)o.codes.push('not_bought');else out.push({index:i,codes:['not_bought'],allergy:[],dislike:[]});out.sort((a,b)=>a.index-b.index);
  }
  return out;
}
const SAY={no_items:'has no items list',no_protein:'has no protein item',no_vegetables:'has no vegetable item (potato and sweet potato count as the staple, not as vegetables)',no_staple:'has no staple (rice, noodles, bread, potato)',too_small:'is far too small a portion',repeat:'repeats a dish name that is already used',allergy:'contains an allergen the student listed',needs_stove:'needs a stove or pan, but the student has only the listed appliances',needs_tool:'uses an appliance the student does not have (only the listed appliances may be used)',needs_cooking:'needs cooking, but the student chose no cooking: use ready-to-eat food or bought meals',too_slow:'takes longer than the student\'s time limit',not_vegetarian:'contains meat or fish, but the student is vegetarian',not_vegan:'contains meat, fish, eggs or dairy, but the student is vegan',over_budget:'is the most expensive meal of a day that costs more than the student\'s daily budget',not_bought:'must be a bought ready-made meal: give it "buy":[{"id":"<ready-made id>","qty":1}] using ids from the ready-made list, and "items":[]',dislike:'contains something the student dislikes'};
export function describe(meals,issues){return issues.map(x=>{const m=meals[x.index]||{};return `${m.meal||'meal'} "${m.name||''}" ${x.codes.map(c=>SAY[c]+(c==='allergy'?' ('+x.allergy.join(', ')+')':c==='dislike'?' ('+x.dislike.join(', ')+')':'')).join('; ')}`}).join(' | ')}
export const score=issues=>issues.reduce((a,x)=>a+(x.codes.includes('allergy')?10:0)+x.codes.length,0);
// Put the result on the meals so the page can show it.
export function markMeals(meals,issues){meals.forEach(m=>{if(m){delete m.check;delete m.allergy_hits;delete m.dislike_hits}});issues.forEach(x=>{const m=meals[x.index];if(!m)return;m.check=x.codes;if(x.allergy.length)m.allergy_hits=x.allergy;if(x.dislike.length)m.dislike_hits=x.dislike});}

// Extra planner rule from the appliances the student listed: what is missing must not be used.
export function applianceRule(appliances,mode){
  const a=String(appliances||'').trim();
  // Quick mode never asks about the kitchen, so an empty list there means "not asked", not "none".
  if(!a)return mode==='quick'?'\nAPPLIANCES: not asked (quick mode). Assume a basic shared dorm kitchen: a rice cooker (電鍋), a microwave, an electric kettle and one pan on an induction cooker. Keep cooking simple, and never tell the student they have no appliances or no kitchen.':'';
  const names={rice_cooker:'a rice cooker (電鍋)',oven:'an oven',air_fryer:'an air fryer'},miss=Object.entries(TOOLS).filter(([,re])=>!re.test(a)).map(([k])=>names[k]);
  let r=`\nAPPLIANCES: the student has only: ${a}.${miss.length?' Do not use '+miss.join(', ')+'.':''}`;
  if(!STOVE_OK.test(a)){const uses=[];if(TOOLS.rice_cooker.test(a))uses.push('the rice cooker steams meat, fish, eggs, tofu and vegetables, cooks rice, congee and one-pot rice, and braises');if(/microwave|微波|vi sóng|micro-ondes|microondas/i.test(a))uses.push('the microwave steams vegetables and eggs, cooks microwave rice and reheats');if(/kettle|熱水壺|ấm|bouilloire|hervidor/i.test(a))uses.push('the kettle makes oats or instant noodles');if(TOOLS.air_fryer.test(a))uses.push('the air fryer makes crispy air-fried food (call it air-fried)');
    r+=` There is no stove, pan, wok or skillet. Never stir-fry, pan-fry, sauté, sear or deep-fry, and never use the words fried, stir-fried or pan in a dish name or method.${uses.length?' Use only: '+uses.join('; ')+'.':''} Choose steamed, braised, boiled or one-pot dishes.`}
  return r;
}

// Can the ready-made list feed this student: a complete breakfast, and two different lunches, within the diet, allergies and dislikes?
export function canBuy(input){const allow=makeAllow(input),o=comboOptions('lunch',allow);return o.length>0&&comboOptions('breakfast',allow).length>0&&comboOptions('lunch',allow,new Set([o[0].main])).length>0}
// "No cooking" means bought ready-made meals. When the shop list has no complete meals for the student (a vegan with several
// allergies, for example), they get ready-to-eat groceries instead: cold tofu, bread, soy milk, raw vegetables.
export function sourceFor(input){
  const none=/no cooking/i.test(String(input.time||''));if(!none&&input.meal_source!=='buy')return;
  if(canBuy(input))input.meal_source='buy';else{input.meal_source='cook';input.time='No cooking'}
}
// Food the student already has but must not eat (kimchi with a shrimp allergy) is left out before the AI plans with it.
export function safePantry(text,allergies){const parsed=parseAllergies(allergies);if(!parsed.keys.length&&!parsed.custom.length)return String(text||'');return String(text||'').split(/[,，、;；\n]/).map(x=>x.trim()).filter(x=>x&&!allergyHits({name:x},parsed).length).join(', ')}
// Extra planner rule when the student chose "No cooking".
export function timeRule(time,diet){
  if(!/no cooking/i.test(String(time||'')))return '';
  const vegan=dietOf(diet)==='vegan'?' VEGAN NO-COOK: the protein is firm_tofu straight from the pack (served cold), canned chickpeas or soy_milk (at least 300 ml); the staple is bread or oats soaked in soy milk; the vegetables are tomato, cucumber, lettuce, or finely sliced raw cabbage and carrot (at least 150 g for lunch and dinner). No yogurt, milk or honey.':'';
  return '\nNO COOKING: the student will not cook at all. Every meal that is not bought ready-made must be ready to eat without any cooking: for example bread, banana, apple, yogurt, milk, soy milk, cucumber, tomato and oats soaked in milk. Never use raw meat, fish, eggs, rice, noodles, pasta or potatoes in items. Prefer ready-made meals from the list when one is given.'+vegan;
}

// The AI does not see the server's prices, so its own sentences about what the plan costs or whether it fits the budget can be wrong.
// Sentences that state a cost are removed (advice to raise the budget stays), and claims that the plan fits are removed when the server says it does not.
const AMOUNT=/(NT\$|NTD|TWD|新台幣|台幣)\s?\d|\d\s?(元|塊|TWD|NTD|đồng|dollars?)(?![a-z])/i;
const RAISE=/increas|rais|higher|at least|more flexib|提高|增加|調高|至少|tăng|ít nhất|augment|au moins|aument|al menos|subir/i;
const FITS=/(within|fits?|fitting|under|inside|suitable for|meets?|matches|stays? (within|under))\b[^.!?。]{0,40}budget|budget[^.!?。]{0,30}\b(is|was|seems)\s+(enough|suitable|sufficient|fine|ok|adequate|reasonable)|budget\s+(easily\s+)?(allows|covers|affords|supports|works for|is enough for)|符合[^。！？]{0,8}預算|預算[^。！？]{0,10}(內|足夠|夠用|符合|合適|適合|範圍)|在預算|trong (phạm vi )?ngân sách|phù hợp[^.!?]{0,25}ngân sách|ngân sách[^.!?]{0,25}(đủ|phù hợp|hợp lý)|dans (le|votre) budget|respecte[^.!?]{0,20}budget|budget[^.!?]{0,25}(suffit|suffisant|adapté|convient)|dentro del presupuesto|presupuesto[^.!?]{0,25}(suficiente|adecuado|alcanza)|se ajusta[^.!?]{0,25}presupuesto/i;
export function scrubBudget(text,over,budgets=[]){
  if(typeof text!=='string'||!text.trim())return text;
  const parts=text.split(/(?<=[.!?。！？])\s*/),own=new Set(budgets.filter(Boolean).map(Math.round));
  // A sentence that only repeats the student's own budget is fine ("NT$10 a day is very low").
  const onlyBudget=t=>{const n=(t.match(/\d[\d,]*/g)||[]).map(x=>Number(x.replace(/,/g,'')));return n.length>0&&n.every(x=>own.has(x))};
  // Over budget: "kept under NT$100" is a claim even when the amount is the student's own budget.
  const LIMIT=/控制在|以內|之內|以下|不超過|不會超過|\bunder\b|below|within|less than|no more than|\bkeeps?\b|dưới|không quá|không vượt|trong vòng|moins de|\bsous\b|ne dépasse|menos de|por debajo|no supera|no pasa/i;
  const kept=parts.filter(t=>!(AMOUNT.test(t)&&!RAISE.test(t)&&(!onlyBudget(t)||(over&&LIMIT.test(t))))&&!(over&&FITS.test(t)));
  return kept.join(text.includes('。')?'':' ').trim();
}

// A tight budget (under about NT$60 a meal when cooking): name the cheap foods so the AI does not start from shrimp or salmon.
export function tightRule(inp){const src=inp.meal_source||'cook';if(src==='buy')return '';const v=Number(String(inp.budget||'').replace(/[^0-9.]/g,''))||0;if(!v)return '';
  const ms=String(inp.meals||'').toLowerCase(),n=Math.max(1,['breakfast','lunch','dinner'].filter(k=>!ms.trim()||ms.includes(k)).length),each=/per meal/i.test(String(inp.budget_type||''))?v:v/n;if(each>=60)return '';
  return `\nTIGHT BUDGET (about NT$${Math.round(each)} a meal): build cooked meals from the cheapest foods: eggs (the regular eggs id, not eggs_premium), firm_tofu, soy milk, minced pork or chicken breast (meat at most once a day, about 100-120 g), cabbage, carrot, bok choy, onion, daikon, rice, noodles or bread, about 150-200 g of vegetables per meal. Breakfast stays under about NT$30 (toast or oats with one egg or a glass of soy milk). No shrimp, salmon, beef, pork belly or other costly items. A plain dish (tomato egg stir-fry, braised tofu with cabbage, minced pork with daikon) is fine, as long as every lunch and dinner still has a protein, a vegetable and rice, noodles or bread.`}
// Tight budget: the AI sometimes picks premium eggs; regular eggs are the same food for less.
export function cheapTwins(meals,inp,allow){if(!tightRule(inp))return 0;let n=0;(meals||[]).forEach(m=>{(Array.isArray(m?.items)?m.items:[]).forEach(it=>{if(it?.id==='eggs_premium'&&(!allow||allow('item','eggs'))){it.id='eggs';n++}})});return n}

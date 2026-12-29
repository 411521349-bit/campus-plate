// Weekly price update (run by .github/workflows/update-prices.yml). Three independent parts:
// 1) vegetables and fruit from the wholesale market (below), 2) everything else from the official retail price index (retail(), further down),
// 3) ready-made food from the shops' own pages (shops(), further down).
// Source: Ministry of Agriculture open data, wholesale market trades (農產品交易行情, daily, free):
//   https://data.moa.gov.tw/Service/OpenData/FromM/FarmTransData.aspx
// Shelf prices in api/_ingredients.mjs stay the anchor. For each item we compare this week's
// national wholesale price with the wholesale price in the week the shelf price was checked,
// and move the shelf price by 60% of that change (shop prices move less than wholesale),
// never below 70% or above 180% of the checked shelf price.
import fs from 'node:fs';
import {TRACKED} from '../api/_ready.mjs';
const ROOT=new URL('..',import.meta.url).pathname;
const OUT=ROOT+'api/_live_prices.mjs';
const API='https://data.moa.gov.tw/Service/OpenData/FromM/FarmTransData.aspx';
// Catalog id -> wholesale crop names (prefixes of 作物名稱, tried in order until one has trades).
const MAP={
  cabbage:[['甘藍']], carrot:[['胡蘿蔔']], tomato:[['番茄-牛番茄'],['番茄']], potato:[['馬鈴薯']], onion:[['洋蔥']],
  spinach:[['菠菜']], cucumber:[['胡瓜']], mushroom:[['香菇']], bok_choy:[['青江白菜','小白菜']], lettuce:[['福山萵苣','萵苣菜','結球萵苣']],
  daikon:[['蘿蔔-']], loofah:[['絲瓜']], enoki:[['金針菇','金絲菇']], king_oyster:[['杏鮑菇']], pumpkin:[['南瓜']],
  sweet_potato:[['甘薯-','甘藷-']], banana:[['香蕉']], broccoli:[['青花菜','青花苔']],
};
const DAMP=0.6,MIN=0.7,MAX=1.8,MIN_KG=500;
// Part 2: the consumer price index by item group, 主計總處 消費者物價基本分類暨項目群指數 (monthly, free, https://data.gov.tw/dataset/9158).
// It is a retail index, so the shelf price moves by the full change since the month it was checked.
const CPI_PAGE='https://data.gov.tw/api/v2/rest/dataset/9158',CPI_URL='https://ws.dgbas.gov.tw/001/Upload/461/relfile/11525/230543/pr0101a3m.xml';
// Eggs change faster than a monthly index: on top of it they follow the daily farm price (農業部 家禽交易行情, https://data.gov.tw/dataset/7536).
// From September 2025 to November 2026 the retail index moved by half of the farm price change (log-log slope 0.49, r = 0.94), hence EGG_PASS.
// Pork and chicken farm prices did not predict the shelf price in the same test (r = 0.23 and 0.06), so meat uses the retail index only.
const EGG_URL='https://data.moa.gov.tw/Service/OpenData/FromM/PoultryTransBoiledChickenData.aspx?$top=1200',EGG_PASS=0.5;
// Catalog id -> number of the item group in the index.
const GROUP={white_rice:1,brown_rice:1,noodles_egg:5,noodles_thin:5,pasta:5,bread:6,oats:8,pork_loin:11,pork_belly:11,ground_pork:11,beef:13,ground_beef:13,
  chicken_breast:15,chicken_thigh:15,chicken_wings:15,eggs:20,eggs_premium:20,fish_fillet:26,salmon:30,shrimp:38,garlic:54,ginger:57,mushroom:87,
  lentils:92,edamame:93,tofu:93,firm_tofu:93,soy_milk:93,apple:115,milk:121,greek_yogurt:123,cooking_oil:126,olive_oil:127,soy_sauce:129};
const args=process.argv.slice(2),file=n=>args.includes(n)?fs.readFileSync(args[args.indexOf(n)+1],'utf8'):null,sample=args.includes('--sample')?JSON.parse(fs.readFileSync(args[args.indexOf('--sample')+1],'utf8')):null;
const today=args.includes('--today')?new Date(args[args.indexOf('--today')+1]):new Date();

const iso=d=>d.toISOString().slice(0,10);
const roc=d=>`${d.getUTCFullYear()-1911}.${String(d.getUTCMonth()+1).padStart(2,'0')}.${String(d.getUTCDate()).padStart(2,'0')}`;
const addDays=(d,n)=>new Date(d.getTime()+n*864e5);
const pick=(r,keys)=>{for(const k of keys)if(r[k]!==undefined&&r[k]!==null&&r[k]!=='')return r[k];return undefined};
const rowName=r=>String(pick(r,['作物名稱','CropName'])||'').trim();
const rowPrice=r=>Number(pick(r,['平均價','Avg_Price','AvgPrice']));
const rowKg=r=>Number(pick(r,['交易量','Trans_Quantity','TransQuantity']));
const rowDate=r=>String(pick(r,['交易日期','TransDate'])||'');

// The catalog as written by hand (shelf price, pack and the date it was checked).
function catalog(){const s=fs.readFileSync(ROOT+'api/_ingredients.mjs','utf8');const i=s.indexOf('export const INGREDIENTS=[');const j=s.indexOf('];',i);return JSON.parse(s.slice(i+'export const INGREDIENTS='.length,j+1));}
function previous(){try{const s=fs.readFileSync(OUT,'utf8');const i=s.indexOf('{');return JSON.parse(s.slice(i,s.lastIndexOf('}')+1));}catch{return {items:{}}}}

async function getJSON(url){for(let a=0;a<3;a++){try{const r=await fetch(url,{headers:{'user-agent':'campus-plate-price-update (github.com/411521349-bit/campus-plate)'},signal:AbortSignal.timeout(45000)});if(!r.ok)throw new Error('HTTP '+r.status);return await r.json();}catch(e){if(a===2)throw e;await new Promise(r=>setTimeout(r,3000*(a+1)));}}}
// All trades between two dates (inclusive), paged.
async function trades(from,to){
  if(sample)return sample.filter(r=>{const d=rowDate(r);return d>=roc(from)&&d<=roc(to)});
  const out=[];for(let skip=0;skip<200000;skip+=2000){const rows=await getJSON(`${API}?$top=2000&$skip=${skip}&StartDate=${roc(from)}&EndDate=${roc(to)}`);if(!Array.isArray(rows))throw new Error('Unexpected answer');out.push(...rows);if(rows.length<2000)break;}
  return out;
}
// Trade-weighted national average price per kg for one catalog item.
function average(rows,id){
  for(const names of MAP[id]){let kg=0,sum=0;const by=new Map();
    rows.forEach(r=>{const n=rowName(r),p=rowPrice(r),q=rowKg(r);if(!(p>0&&q>0)||!names.some(x=>n.startsWith(x)))return;kg+=q;sum+=p*q;by.set(n,(by.get(n)||0)+q)});
    if(kg>=MIN_KG)return {price:Math.round(sum/kg*10)/10,kg:Math.round(kg),crops:[...by].sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0])};}
  return null;
}
// The week a shelf price was checked: the 7 days up to that date, or the middle of the month if only YYYY-MM.
function baseWindow(date){const full=/^\d{4}-\d{2}-\d{2}$/.test(date),d=new Date((full?date:date+'-16')+'T00:00:00Z');return [addDays(d,-6),d];}

async function getText(url){for(let a=0;a<3;a++){try{const r=await fetch(url,{headers:{'user-agent':'campus-plate-price-update (github.com/411521349-bit/campus-plate)'},signal:AbortSignal.timeout(90000)});if(!r.ok)throw new Error('HTTP '+r.status);return await r.text();}catch(e){if(a===2)throw e;await new Promise(r=>setTimeout(r,3000*(a+1)));}}}
const why=e=>String(e.message||e).slice(0,80)+(e.cause?' ('+String(e.cause.code||e.cause.message||e.cause).slice(0,80)+')':'');
// The index as {group number: {'2026-11': 131.96}}.
export function readIndex(xml){const out={};for(const m of xml.matchAll(/<Item>\s*(\d+)([^<(\d][^<]*)<\/Item>\s*<TIME_PERIOD>(\d{4})M(\d{2})<\/TIME_PERIOD>\s*<FREQ>M<\/FREQ>\s*<TYPE>原始值<\/TYPE>\s*<Item_VALUE>([\d.]+)<\/Item_VALUE>/g)){if(m[2][0]==='.')continue;const v=Number(m[5]);if(v>0)((out[m[1]]??={name:m[2].replace(/\(指數基期.*$/,'').trim(),v:{}}).v[m[3]+'-'+m[4]]=v)}return out}
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
async function retail(cat,notes){
  let xml=file('--cpi');
  if(!xml){let url=CPI_URL;try{const d=JSON.parse(await getText(CPI_PAGE)),u=(d.result?.distribution||[]).map(x=>x.resourceDownloadUrl).find(x=>/\.xml$/i.test(x||''));if(u&&/^https:\/\/ws\.dgbas\.gov\.tw\//.test(u))url=u;}catch(e){notes.push('index page not read: '+why(e))}
    try{xml=await getText(url)}catch(e){notes.push('retail index not reached: '+why(e));return null}}
  const idx=readIndex(xml),months=Object.keys(idx[1]?.v||{}).sort(),month=months.at(-1);
  if(!month||Object.keys(idx).length<300){notes.push('retail index not understood');return null}
  // Farm price of eggs per day.
  let farm=null;try{const rows=JSON.parse(file('--eggs')||await getText(EGG_URL)).map(r=>[String(r['日期']).replaceAll('/','-'),Number(r['雞蛋(產地價)'])]).filter(r=>r[1]>0);if(rows.length>60)farm=rows}catch(e){notes.push('egg farm price not reached: '+why(e))}
  const days=(a,b)=>mean((farm||[]).filter(r=>r[0]>=a&&r[0]<=b).map(r=>r[1])),inMonth=m=>days(m+'-01',m+'-31');
  const items={};
  for(const [id,g] of Object.entries(GROUP)){
    const c=cat.find(x=>x.id===id),v=idx[g]?.v;if(!c||!v||!v[month]){notes.push(id+': no index');continue}
    // Checked in a known month: that month (or the latest one published). Only the year is known: the average of that year.
    const base=/^\d{4}$/.test(c.date)?mean(months.filter(m=>m.startsWith(c.date)&&v[m]).map(m=>v[m])):v[c.date.slice(0,7)>month?month:c.date.slice(0,7)];
    if(!base){notes.push(id+': no index for '+c.date);continue}
    const clip=x=>Math.round(Math.min(MAX,Math.max(MIN,x))*1000)/1000,x={index:clip(v[month]/base),base:Math.round(base*100)/100,now:v[month],group:g+idx[g].name,base_date:c.date};
    if(g===20&&farm&&/^\d{4}-\d{2}-\d{2}$/.test(c.date)){
      const last=farm.map(r=>r[0]).sort().at(-1),week=d=>days(iso(addDays(new Date(d+'T00:00:00Z'),-6)),d),bm=c.date.slice(0,7)>month?month:c.date.slice(0,7);
      const now=week(last),then=week(c.date),a=inMonth(month),b=inMonth(bm);
      if(now&&then&&a&&b){x.factor=clip(v[month]*Math.pow(now/a,EGG_PASS)/(v[bm]*Math.pow(then/b,EGG_PASS)));x.farm=last;x.farm_now=Math.round(now*10)/10;x.farm_then=Math.round(then*10)/10}
    }
    items[id]=x;
  }
  return {month,checked:iso(today),source:'DGBAS consumer price index by item group (主計總處 消費者物價項目群指數); eggs also MOA farm price (農業部 家禽交易行情)',items};
}

// Part 3: ready-made food in api/_ready.mjs.
// 7-Eleven publishes its food list as XML (name, kcal, price); FamilyMart's food safety site gives kcal and allergens per product number, no price.
// A price is taken only when it is within 40% of the known one. Allergens are only ever added. An item that is missing twice in a row is no longer offered.
const SEVEN='https://www.7-11.com.tw/freshfoods/read_food_xml.aspx?=',SEVEN_GROUPS=[0,1,2,3,4,5,13,17,18,22];
const FAMILY='https://foodsafety.family.com.tw/Web_FFD_2022/ws/QueryFsProductByItem';
const ALLERGEN=[[/蛋類/,'egg'],[/牛奶|羊奶/,'milk'],[/麩質/,'wheat'],[/大豆/,'soy'],[/花生/,'peanut'],[/堅果/,'tree_nut'],[/魚類/,'fish'],[/甲殼|軟體/,'shellfish'],[/芝麻/,'sesame']];
export function readSeven(xml){const out=new Map();for(const m of xml.matchAll(/<Item\b[^>]*>([\s\S]*?)<\/Item>/g)){const f=k=>(m[1].match(new RegExp('<'+k+'>([^<]*)</'+k+'>'))||[])[1]?.trim()||'',name=f('name'),price=Number(f('price')),kcal=Number(f('kcal'));if(!name)continue;const o=out.get(name)||{};if(price>0)o.price=price;if(kcal>0)o.kcal=Math.round(kcal);out.set(name,o)}return out}
export function readFamily(json){const x=JSON.parse(json)?.LIST?.[0];if(!x)return null;const k=Number((String(x.NOTE||'').match(/熱量\s*([\d.]+)\s*大卡/)||[])[1]),n=Number((String(x.NOTE||'').match(/本包裝含\s*(\d+)\s*份/)||[])[1])||1;
  return {name:x.PRODNAME,kcal:k>0?Math.round(k*n):0,allergens:[...new Set((x.ANAPHY||[]).flatMap(a=>ALLERGEN.filter(([re])=>re.test(a)).map(([,id])=>id)))]}}
async function shops(old,notes){
  const items={},prev=old?.items||{},miss=(id,was)=>{const n=(was?.miss||0)+1;items[id]={...was,miss:n,...(n>1?{off:true}:{})}};let seen=0;
  const web=TRACKED.filter(t=>t.web),fam=TRACKED.filter(t=>t.code),keep=l=>l.forEach(t=>{if(prev[t.id])items[t.id]=prev[t.id]});
  try{const all=new Map();if(file('--seven'))readSeven(file('--seven')).forEach((v,k)=>all.set(k,v));else for(const g of SEVEN_GROUPS)readSeven(await getText(SEVEN+g)).forEach((v,k)=>all.set(k,{...all.get(k),...v}));
    const hit=web.filter(t=>all.has(t.web));if(all.size<(file('--seven')?5:300)||hit.length<web.length/2)throw new Error('only '+all.size+' items, '+hit.length+' known');
    web.forEach(t=>{const x=all.get(t.web);if(!x)return miss(t.id,prev[t.id]);const o={};if(x.price&&x.price>=t.price*0.6&&x.price<=t.price*1.4)o.price=x.price;else if(x.price)notes.push(t.id+': price '+x.price+' ignored');if(x.kcal)o.kcal=x.kcal;items[t.id]=o});seen++;
  }catch(e){notes.push('7-Eleven list not read: '+why(e));keep(web)}
  try{const got=[];for(const t of fam){let x;if(file('--family'))x=JSON.parse(file('--family'))[t.code]||null;else{const r=await fetch(FAMILY,{method:'POST',headers:{'content-type':'application/json','user-agent':'campus-plate-price-update (github.com/411521349-bit/campus-plate)'},body:JSON.stringify({MEMBER:'N',CMNO:t.code}),signal:AbortSignal.timeout(45000)});if(!r.ok)throw new Error('HTTP '+r.status);x=await r.text()}got.push([t,x?readFamily(typeof x==='string'?x:JSON.stringify(x)):null])}
    if(got.filter(g=>g[1]).length<fam.length/2)throw new Error('only '+got.filter(g=>g[1]).length+' items known');
    got.forEach(([t,x])=>{if(!x)return miss(t.id,prev[t.id]);items[t.id]={...(x.kcal?{kcal:x.kcal}:{}),allergens:x.allergens}});seen++;
  }catch(e){notes.push('FamilyMart food safety site not read: '+why(e));keep(fam)}
  return seen?{checked:iso(today),source:'7-Eleven food list and FamilyMart food safety site',items}:old||null;
}

async function main(){
  const cat=catalog(),prev=previous(),items={},notes=[];
  const end=addDays(new Date(iso(today)+'T00:00:00Z'),-1),start=addDays(end,-6);
  let now;try{now=await trades(start,end);}catch(e){now=null;notes.push('wholesale data not reached: '+String(e.message||e).slice(0,80)+(e.cause?' ('+String(e.cause.code||e.cause.message||e.cause).slice(0,120)+')':''));
    if(!sample)try{const {execFileSync}=await import('node:child_process');notes.push('curl: '+execFileSync('curl',['-sS','-o','/dev/null','-w','%{http_code} %{ssl_verify_result} %{remote_ip}','--max-time','30',API+'?$top=1'],{encoding:'utf8'}).trim());}catch(c){notes.push('curl failed: '+String(c.stderr||c.message).trim().slice(0,160));}}
  if(now&&now.length<200){notes.push('only '+now.length+' trades this week');now=null;}
  const shop=(!sample||args.includes('--cpi'))&&await retail(cat,notes)||prev.retail||null,shopNew=shop&&shop!==prev.retail;
  // A source that does not answer keeps last week's numbers. Nothing new at all: change nothing.
  const food=(!sample||args.includes('--seven')||args.includes('--family'))&&await shops(prev.ready,notes)||prev.ready||null,foodNew=food&&food!==prev.ready;
  if(!now&&!shopNew&&!foodNew){console.log('No new data, prices unchanged:',notes.join(' | '));return;}
  const baseCache=new Map();
  for(const id of Object.keys(MAP)){
    const c=cat.find(x=>x.id===id);if(!c)continue;
    const old=prev.items?.[id];
    if(!now){if(old&&old.base_date===c.date)items[id]=old;continue}
    const cur=average(now,id);if(!cur){notes.push(id+': no trades');continue;}
    let ref=old&&old.base_date===c.date?old.ref:null,refKg=old?.ref_kg;
    if(!ref){const key=c.date;if(!baseCache.has(key)){const [a,b]=baseWindow(c.date);try{baseCache.set(key,await trades(a,b));}catch(e){baseCache.set(key,null);notes.push('base week '+key+' not reached');}}
      const rows=baseCache.get(key),b=rows&&average(rows,id);if(b){ref=b.price;refKg=b.kg;}else{ref=cur.price;refKg=cur.kg;notes.push(id+': base week has no trades, starting from this week');}}
    const ratio=cur.price/ref,factor=Math.round(Math.min(MAX,Math.max(MIN,1+DAMP*(ratio-1)))*100)/100;
    items[id]={factor,now:cur.price,now_kg:cur.kg,ref,ref_kg:refKg,base_date:c.date,crops:cur.crops};
  }
  const live={updated:now?iso(today):(prev.updated||null),checked:iso(today),window:now?[iso(start),iso(end)]:(prev.window||null),source:'MOA wholesale market trades (農產品交易行情)',notes,items,retail:shop,ready:food};
  const text='// Written every week by scripts/update-prices.mjs (GitHub Actions). Do not edit by hand.\n// factor = how much each vegetable or fruit shelf price in _ingredients.mjs moves with this week\'s wholesale market.\n// retail = the official retail price index for everything else (index) and, for eggs, this week\'s farm price (factor).\nexport const LIVE='+JSON.stringify(live,null,1)+';\n';
  fs.writeFileSync(OUT,text);
  console.log('updated',live.updated,'items',Object.keys(items).length,'notes',notes.join(' | '));
  Object.entries(items).forEach(([id,x])=>console.log(id.padEnd(13),'factor',x.factor,'now',x.now,'ref',x.ref,x.crops?.join(',')));
  if(food)console.log('ready-made',food.checked,JSON.stringify(food.items));
  if(shop){console.log('retail index',shop.month);Object.entries(shop.items).forEach(([id,x])=>console.log(id.padEnd(15),x.index,x.factor||'',x.group,x.base,'->',x.now))}
}
// The free account database is closed after about a month without use, so it is asked a tiny question once a week.
const ping=()=>fetch('https://campus-plate-six.vercel.app/api/auth?ping=1',{signal:AbortSignal.timeout(15000)}).then(r=>console.log('account database',r.status)).catch(()=>console.log('account database not reached'));
main().catch(e=>{console.error(e);process.exitCode=1}).then(()=>process.argv.length>2?null:ping());

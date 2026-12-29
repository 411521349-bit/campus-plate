// Weekly price update for vegetables and fruit (run by .github/workflows/update-prices.yml).
// Source: Ministry of Agriculture open data, wholesale market trades (農產品交易行情, daily, free):
//   https://data.moa.gov.tw/Service/OpenData/FromM/FarmTransData.aspx
// Shelf prices in api/_ingredients.mjs stay the anchor. For each item we compare this week's
// national wholesale price with the wholesale price in the week the shelf price was checked,
// and move the shelf price by 60% of that change (shop prices move less than wholesale),
// never below 70% or above 180% of the checked shelf price.
import fs from 'node:fs';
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
const args=process.argv.slice(2),sample=args.includes('--sample')?JSON.parse(fs.readFileSync(args[args.indexOf('--sample')+1],'utf8')):null;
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

async function main(){
  const cat=catalog(),prev=previous(),items={},notes=[];
  const end=addDays(new Date(iso(today)+'T00:00:00Z'),-1),start=addDays(end,-6);
  let now;try{now=await trades(start,end);}catch(e){now=null;notes.push('wholesale data not reached: '+String(e.message||e).slice(0,80)+(e.cause?' ('+String(e.cause.code||e.cause.message||e.cause).slice(0,120)+')':''));
    if(!sample)try{const {execFileSync}=await import('node:child_process');notes.push('curl: '+execFileSync('curl',['-sS','-o','/dev/null','-w','%{http_code} %{ssl_verify_result} %{remote_ip}','--max-time','30',API+'?$top=1'],{encoding:'utf8'}).trim());}catch(c){notes.push('curl failed: '+String(c.stderr||c.message).trim().slice(0,160));}}
  if(now&&now.length<200){notes.push('only '+now.length+' trades this week');now=null;}
  // No data this week (the site only answers computers in Taiwan): keep last week's prices and change nothing.
  if(!now){console.log('No wholesale data, prices unchanged:',notes.join(' | '));return;}
  const baseCache=new Map();
  for(const id of Object.keys(MAP)){
    const c=cat.find(x=>x.id===id);if(!c)continue;
    const old=prev.items?.[id];
    if(!now){if(old&&old.base_date===c.date)items[id]=old;continue;}
    const cur=average(now,id);if(!cur){notes.push(id+': no trades');continue;}
    let ref=old&&old.base_date===c.date?old.ref:null,refKg=old?.ref_kg;
    if(!ref){const key=c.date;if(!baseCache.has(key)){const [a,b]=baseWindow(c.date);try{baseCache.set(key,await trades(a,b));}catch(e){baseCache.set(key,null);notes.push('base week '+key+' not reached');}}
      const rows=baseCache.get(key),b=rows&&average(rows,id);if(b){ref=b.price;refKg=b.kg;}else{ref=cur.price;refKg=cur.kg;notes.push(id+': base week has no trades, starting from this week');}}
    const ratio=cur.price/ref,factor=Math.round(Math.min(MAX,Math.max(MIN,1+DAMP*(ratio-1)))*100)/100;
    items[id]={factor,now:cur.price,now_kg:cur.kg,ref,ref_kg:refKg,base_date:c.date,crops:cur.crops};
  }
  const live={updated:now?iso(today):(prev.updated||null),checked:iso(today),window:now?[iso(start),iso(end)]:(prev.window||null),source:'MOA wholesale market trades (農產品交易行情)',notes,items};
  const text='// Written every week by scripts/update-prices.mjs (GitHub Actions). Do not edit by hand.\n// factor = how much each vegetable or fruit shelf price in _ingredients.mjs moves with this week\'s wholesale market.\nexport const LIVE='+JSON.stringify(live,null,1)+';\n';
  fs.writeFileSync(OUT,text);
  console.log('updated',live.updated,'items',Object.keys(items).length,'notes',notes.join(' | '));
  Object.entries(items).forEach(([id,x])=>console.log(id.padEnd(13),'factor',x.factor,'now',x.now,'ref',x.ref,x.crops?.join(',')));
}
// The free account database is closed after about a month without use, so it is asked a tiny question once a week.
const ping=()=>fetch('https://campus-plate-six.vercel.app/api/auth?ping=1',{signal:AbortSignal.timeout(15000)}).then(r=>console.log('account database',r.status)).catch(()=>console.log('account database not reached'));
main().catch(e=>{console.error(e);process.exitCode=1}).then(()=>process.argv.length>2?null:ping());

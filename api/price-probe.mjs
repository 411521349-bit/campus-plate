// Temporary check: can the server reach the MOA wholesale open data? (removed after the test)
export const config={maxDuration:30};
export default {async fetch(){
  const urls=['https://data.moa.gov.tw/Service/OpenData/FromM/FarmTransData.aspx?$top=2','https://data.coa.gov.tw/Service/OpenData/FromM/FarmTransData.aspx?$top=2','https://amis.afa.gov.tw/'];
  const out=[];for(const u of urls){const t=Date.now();try{const r=await fetch(u,{signal:AbortSignal.timeout(9000)});const x=await r.text();out.push({u,status:r.status,ms:Date.now()-t,head:x.slice(0,300)})}catch(e){out.push({u,err:String(e.message||e)+(e.cause?' '+String(e.cause.code||e.cause.message):''),ms:Date.now()-t})}}
  return new Response(JSON.stringify({region:process.env.VERCEL_REGION||null,out},null,1),{headers:{'content-type':'application/json'}});
}};

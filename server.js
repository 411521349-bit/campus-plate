const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const envFile = path.join(root, '..', '.env.local');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*OPENAI_API_KEY\s*=\s*(.*?)\s*$/);
    if (m && !process.env.OPENAI_API_KEY) process.env.OPENAI_API_KEY = m[1].replace(/^['"]|['"]$/g, '');
  }
}
const send = (res, status, data) => {res.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data));};
const server = http.createServer(async (req,res) => {
  if (req.method === 'GET' && ['/', '/index.html', '/app.js', '/style.css'].includes(req.url)) {
    const name = req.url === '/' ? 'index.html' : req.url.slice(1);
    res.writeHead(200, {'Content-Type':name.endsWith('.html')?'text/html; charset=utf-8':name.endsWith('.css')?'text/css; charset=utf-8':'text/javascript; charset=utf-8'});
    return fs.createReadStream(path.join(root, name)).pipe(res);
  }
  if (req.method !== 'POST' || req.url !== '/api/plan') return send(res,404,{error:'Not found'});
  if (!process.env.OPENAI_API_KEY) return send(res,503,{error:'AI connection is not configured yet.'});
  let body = '';
  for await (const chunk of req) { body += chunk; if (body.length > 12000) return send(res,413,{error:'Input is too long.'}); }
  let form; try { form = JSON.parse(body); } catch { return send(res,400,{error:'Invalid request.'}); }
  const input = {budget:String(form.budget||'').slice(0,80), time:String(form.time||'').slice(0,80), diet:String(form.diet||'').slice(0,150), avoid:String(form.avoid||'').slice(0,300), likes:String(form.likes||'').slice(0,300)};
  try {
    const upstream = await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{'Authorization':`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'},signal:AbortSignal.timeout(45000),body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4.1-mini',instructions:'You help students in Taiwan brainstorm approachable meals. Give 3 meals (breakfast, lunch, dinner) with Traditional Chinese dish names where useful. Respond ONLY with valid JSON: {"intro":"...","meals":[{"name":"...","description":"...","ingredients":["..."],"preparation":"..."}],"shopping":["..."],"budget_note":"..."}. Avoid all ingredients requested by the user; do not assert allergy safety or medical suitability. Avoid calorie counts, weight-loss or body-shape advice. Do not invent prices; if budget is provided, explain that actual prices vary and must be checked. For serious allergies mention checking labels and cross-contact. No diagnosis, treatment, or individual nutrition targets. Keep English clear and concise.',input:JSON.stringify(input),max_output_tokens:1100})});
    if (!upstream.ok) { const error=await upstream.json().catch(()=>({})); const msg=error?.error?.code==='insufficient_quota'?'The API account has no available quota or credits.':'Could not generate a plan. Check the API connection and try again.'; return send(res,502,{error:msg}); }
    const data=await upstream.json(); const output=(data.output||[]).flatMap(x=>x.content||[]).find(x=>x.type==='output_text')?.text;
    if (!output) throw Error('Missing response');
    const plan=JSON.parse(output.replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''));
    if (!Array.isArray(plan.meals)||!Array.isArray(plan.shopping)) throw Error('Invalid response');
    return send(res,200,{plan});
  } catch { return send(res,502,{error:'Could not generate a plan. Please try again.'}); }
});
server.listen(process.env.PORT||3000,'127.0.0.1',()=>console.log('Campus Plate running at http://127.0.0.1:'+(process.env.PORT||3000)));

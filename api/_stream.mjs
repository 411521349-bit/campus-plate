// Streaming helpers. The prompt and model stay the same; only the way the answer travels changes,
// so the page can show each meal as soon as the AI has written it.

// Read an OpenAI Responses stream (server-sent events). onText(fullText, delta) runs on every text delta.
export async function readOpenAIStream(upstream,onText){
  const reader=upstream.body.getReader(),dec=new TextDecoder();let buf='',text='';
  for(;;){
    const {value,done}=await reader.read();if(done)break;
    buf+=dec.decode(value,{stream:true});
    let i;while((i=buf.indexOf('\n\n'))>=0){
      const chunk=buf.slice(0,i);buf=buf.slice(i+2);
      for(const line of chunk.split('\n')){
        if(!line.startsWith('data:'))continue;const d=line.slice(5).trim();if(!d||d==='[DONE]')continue;
        let ev;try{ev=JSON.parse(d)}catch{continue}
        if(ev.type==='response.output_text.delta'&&typeof ev.delta==='string'){text+=ev.delta;onText(text,ev.delta)}
        else if(ev.type==='response.failed'||ev.type==='error')throw new Error('stream failed');
      }
    }
  }
  return text;
}

// The objects already complete in the JSON array that follows "key": in a partial JSON text.
export function finishedItems(text,key){
  const k=text.indexOf('"'+key+'"');if(k<0)return [];const a=text.indexOf('[',k);if(a<0)return [];
  const out=[];let depth=0,start=-1,inStr=false,esc=false;
  for(let i=a+1;i<text.length;i++){
    const ch=text[i];
    if(inStr){if(esc)esc=false;else if(ch==='\\')esc=true;else if(ch==='"')inStr=false;continue}
    if(ch==='"'){inStr=true;continue}
    if(ch==='{'){if(depth===0)start=i;depth++}
    else if(ch==='}'){depth--;if(depth===0&&start>=0){try{out.push(JSON.parse(text.slice(start,i+1)))}catch{}start=-1}}
    else if(ch===']'&&depth===0)break;
  }
  return out;
}

// A newline-delimited JSON response. run(send) does the work; its result is sent as the final event.
export function ndjson(run){
  const enc=new TextEncoder();
  const body=new ReadableStream({async start(ctrl){
    const send=o=>{try{ctrl.enqueue(enc.encode(JSON.stringify(o)+'\n'))}catch{}};
    try{const final=await run(send);send(final)}catch(e){send({type:'error',error:e?.msg||'Could not generate a plan. Please try again.'})}
    try{ctrl.close()}catch{}
  }});
  return new Response(body,{status:200,headers:{'content-type':'application/x-ndjson; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
}

// The first complete JSON object in a text (an answer may carry two objects or words after the JSON).
export function firstJSON(t) { const a = t.indexOf('{'); if (a < 0) return t; let d = 0, str = false, esc = false; for (let i = a; i < t.length; i++) { const c = t[i]; if (str) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') str = false; continue; } if (c === '"') str = true; else if (c === '{') d++; else if (c === '}' && --d === 0) return t.slice(a, i + 1); } return t.slice(a); }

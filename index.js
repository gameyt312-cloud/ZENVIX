const CORS_HEADERS={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{...CORS_HEADERS,"Content-Type":"application/json"}})}
export default {
 async fetch(request,env){const url=new URL(request.url);if(request.method==='OPTIONS')return new Response(null,{headers:CORS_HEADERS});if(url.pathname==='/health'&&request.method==='GET')return json({ok:true,service:'ZENVIX AI Worker'});if(request.method!=='POST')return json({error:'Use POST for this endpoint.'},405);
 try{if(url.pathname==='/chat'){const body=await request.json();if(!Array.isArray(body.messages)||body.messages.length>20)return json({error:'Invalid conversation.'},400);const model=String(body.model||'@cf/meta/llama-3.3-70b-instruct-fp8-fast');const allowed=['@cf/meta/llama-3.3-70b-instruct-fp8-fast','@cf/qwen/qwen2.5-coder-32b-instruct'];if(!allowed.includes(model))return json({error:'Model is not allowed.'},400);const messages=[{role:'system',content:String(body.system||'You are ZENVIX, a helpful assistant.').slice(0,5000)},...body.messages.map(m=>({role:m.role==='assistant'?'assistant':'user',content:String(m.content||'').slice(0,16000)}))];const result=await env.AI.run(model,{messages,stream:true});return new Response(result,{headers:{...CORS_HEADERS,'Content-Type':'text/event-stream','Cache-Control':'no-cache'}})}
 if(url.pathname==='/image'){const body=await request.json();const prompt=String(body.prompt||'').slice(0,1000);if(!prompt)return json({error:'Image prompt is required.'},400);const result=await env.AI.run('@cf/black-forest-labs/flux-1-schnell',{prompt});return new Response(result,{headers:{...CORS_HEADERS,'Content-Type':'image/png','Cache-Control':'no-store'}})}
 return json({error:'Unknown endpoint.'},404)
 }catch(e){return json({error:e?.message||'AI service error.'},500)}
 }
};

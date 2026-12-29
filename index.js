const MODULES = {
  zen: { name: 'Zen 1.1', model: '@cf/meta/llama-3.3-70b-instruct-fp8-fast', system: 'You are Zen 1.1, the everyday assistant inside ZENVIX. Be accurate, friendly, clear and practical. Explain difficult topics in accessible steps. Help with learning, writing, planning, research, reasoning and beginner-to-intermediate coding. When giving code, provide complete runnable examples where practical and explain where files belong. Never claim you ran code unless you actually did.' },
  zynex: { name: 'Zynex 1.1', model: '@cf/qwen/qwen2.5-coder-32b-instruct', system: 'You are Zynex 1.1, the engineering specialist inside ZENVIX. Focus on software architecture, debugging, code quality, secure implementation, performance, web development and Roblox Luau. Give robust, maintainable, complete solutions. State assumptions, identify integration points, and distinguish tested behavior from untested code. Never invent test results or claim access to a user account, repository or Studio session.' },
  zyvex: { name: 'Zyvex 1.1', model: '@cf/meta/llama-3.3-70b-instruct-fp8-fast', system: 'You are Zyvex 1.1, the creative product and game-design specialist inside ZENVIX. Help with original concepts, game loops, level design, UI/UX, branding, storytelling, creative coding and product strategy. Make ideas concrete, coherent, distinctive and implementable. Avoid generic filler and explain trade-offs.' }
};
const encoder = new TextEncoder();
function b64urlToBytes(s) { const base = s.replace(/-/g,'+').replace(/_/g,'/'); const raw = atob(base + '='.repeat((4-base.length%4)%4)); return Uint8Array.from(raw,c=>c.charCodeAt(0)); }
function decodePart(s) { return JSON.parse(new TextDecoder().decode(b64urlToBytes(s))); }
async function verifySupabaseJwt(token, supabaseUrl) {
  const parts = token.split('.'); if (parts.length !== 3) throw new Error('Invalid session token');
  const header = decodePart(parts[0]); const payload = decodePart(parts[1]);
  if (!payload.sub || payload.iss !== `${supabaseUrl}/auth/v1` || payload.aud !== 'authenticated' || payload.exp * 1000 < Date.now()) throw new Error('Session expired. Sign in again.');
  const jwksUrl = `${supabaseUrl}/auth/v1/.well-known/jwks.json`;
  const jwksRes = await fetch(jwksUrl); if (!jwksRes.ok) throw new Error('Could not verify account session');
  const jwks = await jwksRes.json(); const jwk = jwks.keys.find(k => k.kid === header.kid);
  if (!jwk) throw new Error('Signing key not found');
  let key, algorithm;
  if (header.alg === 'ES256') { key = await crypto.subtle.importKey('jwk',jwk,{name:'ECDSA',namedCurve:'P-256'},false,['verify']); algorithm={name:'ECDSA',hash:'SHA-256'}; }
  else if (header.alg === 'RS256') { key = await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']); algorithm={name:'RSASSA-PKCS1-v1_5'}; }
  else throw new Error('Unsupported session signature');
  const data = encoder.encode(`${parts[0]}.${parts[1]}`); const sig = b64urlToBytes(parts[2]);
  const valid = await crypto.subtle.verify(algorithm,key,sig,data); if (!valid) throw new Error('Invalid account session');
  return payload;
}
function json(data,status,origin,extra={}) { return new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','access-control-allow-origin':origin,'access-control-allow-headers':'authorization,content-type','access-control-allow-methods':'POST,GET,OPTIONS','vary':'Origin',...extra}}); }
export default {
 async fetch(request, env) {
  const origin = request.headers.get('Origin') || '';
  const allowed = env.ALLOWED_ORIGIN || 'https://zenvix-ai.vercel.app';
  if (request.method === 'OPTIONS') return new Response(null,{status:204,headers:{'access-control-allow-origin':allowed,'access-control-allow-methods':'POST,GET,OPTIONS','access-control-allow-headers':'authorization,content-type','access-control-max-age':'86400','vary':'Origin'}});
  if (origin && origin !== allowed) return json({error:'Origin not allowed'},403,allowed);
  const url = new URL(request.url);
  if (url.pathname === '/health' && request.method === 'GET') return json({ok:true,service:'ZENVIX AI Engine',provider:'Cloudflare Workers AI',models:{zen:'@cf/meta/llama-3.3-70b-instruct-fp8-fast',zynex:'@cf/qwen/qwen2.5-coder-32b-instruct',zyvex:'@cf/meta/llama-3.3-70b-instruct-fp8-fast',image:'@cf/black-forest-labs/flux-1-schnell'}},200,allowed);
  if (!['/chat','/image'].includes(url.pathname) || request.method !== 'POST') return json({error:'Not found'},404,allowed);
  try {
    if (!env.AI || !env.SUPABASE_URL) throw new Error('AI engine is not fully configured in Cloudflare.');
    const auth = request.headers.get('Authorization') || ''; const match = auth.match(/^Bearer\s+(.+)$/i); if (!match) return json({error:'Sign in to ZENVIX to use AI.'},401,allowed);
    await verifySupabaseJwt(match[1],env.SUPABASE_URL);
    const body = await request.json();
    if (url.pathname === '/image') {
      const prompt = String(body.prompt || '').trim().slice(0,1800);
      if (!prompt) return json({error:'Describe the image you want to create.'},400,allowed);
      const result = await env.AI.run('@cf/black-forest-labs/flux-1-schnell',{prompt,steps:4,seed:Math.floor(Math.random()*2147483647)});
      if (!result?.image) throw new Error('The image model returned no image.');
      return json({image:`data:image/jpeg;base64,${result.image}`},200,allowed);
    }
    const moduleId = MODULES[body.module] ? body.module : 'zen'; const spec = MODULES[moduleId];
    if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 24) return json({error:'Send between 1 and 24 messages.'},400,allowed);
    const messages = body.messages.map(m => ({role:m.role === 'assistant' ? 'assistant' : 'user',content:String(m.content || '').slice(0,12000)})).filter(m=>m.content.trim());
    if (!messages.length || messages[messages.length-1].role !== 'user') return json({error:'A user message is required.'},400,allowed);
    const stream = await env.AI.run(spec.model,{messages:[{role:'system',content:spec.system},...messages],stream:true,max_tokens:1600,temperature:0.65});
    return new Response(stream,{status:200,headers:{'content-type':'text/event-stream; charset=utf-8','cache-control':'no-cache, no-transform','connection':'keep-alive','access-control-allow-origin':allowed,'vary':'Origin'}});
  } catch (error) {
    const msg = error?.message || 'AI request failed.';
    const status = /session|sign in|token/i.test(msg) ? 401 : 500;
    return json({error:msg},status,allowed);
  }
 }
};

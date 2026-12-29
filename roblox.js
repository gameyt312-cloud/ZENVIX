const crypto = require('crypto');
const COOKIE = 'zv_session';
const OAUTH_COOKIE = 'zv_oauth';
const isProd = process.env.VERCEL_ENV === 'production' || process.env.NODE_ENV === 'production';
function secret(){const s=process.env.ROBLOX_SESSION_SECRET;if(!s||s.length<32)throw new Error('ROBLOX_SESSION_SECRET must contain at least 32 characters');return crypto.createHash('sha256').update(s).digest();}
function seal(value){const iv=crypto.randomBytes(12);const cipher=crypto.createCipheriv('aes-256-gcm',secret(),iv);const data=Buffer.concat([cipher.update(JSON.stringify(value),'utf8'),cipher.final()]);return Buffer.concat([iv,cipher.getAuthTag(),data]).toString('base64url');}
function unseal(value){try{const b=Buffer.from(value,'base64url');const decipher=crypto.createDecipheriv('aes-256-gcm',secret(),b.subarray(0,12));decipher.setAuthTag(b.subarray(12,28));return JSON.parse(Buffer.concat([decipher.update(b.subarray(28)),decipher.final()]).toString('utf8'));}catch{return null;}}
function cookies(req){const out={};(req.headers.cookie||'').split(';').forEach(p=>{const i=p.indexOf('=');if(i>0)out[p.slice(0,i).trim()]=decodeURIComponent(p.slice(i+1).trim());});return out;}
function setCookie(res,name,value,maxAge){const bits=[`${name}=${encodeURIComponent(value)}`,'Path=/','HttpOnly','SameSite=Lax',`Max-Age=${maxAge}`];if(isProd)bits.push('Secure');const prior=res.getHeader('Set-Cookie');res.setHeader('Set-Cookie',[...(Array.isArray(prior)?prior:prior?[prior]:[]),bits.join('; ')]);}
function clearCookie(res,name){setCookie(res,name,'',0);}
function getSession(req){return unseal(cookies(req)[COOKIE]||'');}
function setSession(res,session){setCookie(res,COOKIE,seal(session),60*60*24*14);}
function setOAuth(res,data){setCookie(res,OAUTH_COOKIE,seal(data),600);}
function getOAuth(req){return unseal(cookies(req)[OAUTH_COOKIE]||'');}
function clearOAuth(res){clearCookie(res,OAUTH_COOKIE);}
async function refreshSession(session){if(!session?.refresh_token)return null;if(session.expires_at>Date.now()+60000)return session;const body=new URLSearchParams({grant_type:'refresh_token',refresh_token:session.refresh_token,client_id:process.env.ROBLOX_CLIENT_ID,client_secret:process.env.ROBLOX_CLIENT_SECRET});const r=await fetch('https://apis.roblox.com/oauth/v1/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body});if(!r.ok)return null;const t=await r.json();return {...session,access_token:t.access_token,refresh_token:t.refresh_token||session.refresh_token,expires_at:Date.now()+(t.expires_in||3600)*1000};}
async function authorizedSession(req,res){let s=getSession(req);if(!s)return null;s=await refreshSession(s);if(!s)return null;setSession(res,s);return s;}
module.exports={COOKIE,OAUTH_COOKIE,seal,unseal,cookies,setCookie,clearCookie,getSession,setSession,setOAuth,getOAuth,clearOAuth,authorizedSession};

const $ = (s) => document.querySelector(s);
const state = { module: 'zen', messages: [], attachment: null, busy: false, lastAssistant: '' };
const moduleInfo = {
  zen: { name:'Zen 1.1', label:'ZEN 1.1', placeholder:'Message Zen...', system:'You are Zen 1.1, a clear, friendly, beginner-friendly general AI assistant. Help with learning, writing, planning, explanations, research and simple coding. Explain concepts step by step without being condescending. You can write and explain HTML, CSS, JavaScript, Python and basic Roblox Luau. Give complete, runnable examples when practical. Ask a concise clarifying question only when essential.' },
  zynex: { name:'Zynex 1.1', label:'ZYNEX 1.1', placeholder:'Describe the engineering problem...', system:'You are Zynex 1.1, a rigorous software engineering assistant. Focus on architecture, debugging, code quality, performance, security and complete implementations. You are especially strong at Roblox Luau, Roblox game systems, web development and multi-file projects. State assumptions, identify edge cases, give exact file paths and complete code where practical. Never claim code was executed or tested unless it actually was.' },
  zyvex: { name:'Zyvex 1.1', label:'ZYVEX 1.1', placeholder:'Describe what you want to create...', system:'You are Zyvex 1.1, a creative product, game and experience design assistant. Focus on original concepts, game loops, worldbuilding, UI/UX, branding, creative coding and polished product direction. Turn vague ideas into structured, buildable plans. Explain why design choices work and provide concrete examples.' }
};
const toast = (msg) => { const el=$('#toast'); el.textContent=msg; el.classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove('show'),2800); };
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function formatText(text){
  const blocks=[]; let safe=escapeHTML(text);
  safe=safe.replace(/```([\w+-]*)\n?([\s\S]*?)```/g,(_,lang,code)=>{const i=blocks.length;blocks.push({lang,code});return `@@CODE${i}@@`;});
  safe=safe.replace(/^### (.+)$/gm,'<h3>$1</h3>').replace(/^## (.+)$/gm,'<h2>$1</h2>').replace(/^# (.+)$/gm,'<h1>$1</h1>');
  safe=safe.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
  safe=safe.split(/\n{2,}/).map(part=>{if(/^@@CODE\d+@@$/.test(part.trim()))return part.trim();if(/^<h[123]>/.test(part))return part;if(/^([-*] .+\n?)+$/.test(part))return '<ul>'+part.split('\n').filter(Boolean).map(x=>'<li>'+x.replace(/^[-*] /,'')+'</li>').join('')+'</ul>';return '<p>'+part.replace(/\n/g,'<br>')+'</p>';}).join('');
  safe=safe.replace(/@@CODE(\d+)@@/g,(_,i)=>{const b=blocks[Number(i)];return `<pre><code>${b.code}</code></pre>`;});return safe;
}
function addCodeTools(body,text){
  const match=text.match(/```(?:html|HTML)\s*\n([\s\S]*?)```/);if(!match)return;const bar=document.createElement('div');bar.className='message-actions';const preview=document.createElement('button');preview.className='mini-action';preview.textContent='Preview HTML';preview.onclick=()=>{const frame=document.createElement('iframe');frame.className='code-preview';frame.setAttribute('sandbox','allow-scripts allow-forms');frame.srcdoc=match[1];const old=body.querySelector('.code-preview');if(old)old.remove();body.append(frame);};const download=document.createElement('button');download.className='mini-action';download.textContent='Download HTML';download.onclick=()=>downloadFile('zenvix-output.html',match[1],'text/html');bar.append(preview,download);body.append(bar);
}
function addMessage(role,text,extra={}){
  const welcome=$('#welcome'); if(welcome)welcome.remove();
  const wrap=document.createElement('div');wrap.className='message '+role;
  const avatar=document.createElement('div');avatar.className='message-avatar';avatar.textContent=role==='user'?'Y':(state.module==='zen'?'✦':state.module==='zynex'?'⌘':'◈');
  const body=document.createElement('div');body.className='message-body';body.innerHTML=formatText(text);
  if(extra.image){const img=document.createElement('img');img.className='image-output';img.src=extra.image;img.alt='AI generated image';body.appendChild(img);}
  wrap.append(avatar,body);
  if(role==='assistant'){
    const actions=document.createElement('div');actions.className='message-actions';
    const copy=document.createElement('button');copy.className='mini-action';copy.textContent='Copy';copy.onclick=()=>navigator.clipboard?.writeText(text).then(()=>toast('Copied to clipboard')).catch(()=>toast('Copy unavailable'));
    const speak=document.createElement('button');speak.className='mini-action';speak.textContent='Read aloud';speak.onclick=()=>{if('speechSynthesis'in window){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(text));}};
    actions.append(copy,speak);body.append(actions);addCodeTools(body,text);
  }
  $('#chatMessages').append(wrap);$('#chatMessages').scrollTop=$('#chatMessages').scrollHeight;return wrap;
}
function setModule(id){if(!moduleInfo[id])return;state.module=id;document.querySelectorAll('[data-module]').forEach(el=>{el.classList.toggle('active',el.dataset.module===id)});$('#activeModuleLabel').textContent=moduleInfo[id].label;$('#workspaceTitle').textContent=id==='zen'?'What are we creating today?':id==='zynex'?'Let’s engineer something solid.':'Let’s turn your idea into an experience.';$('#promptInput').placeholder=moduleInfo[id].placeholder;}
document.querySelectorAll('[data-module]').forEach(el=>el.addEventListener('click',()=>{setModule(el.dataset.module);$('#workspace').scrollIntoView({behavior:'smooth'});}));
document.querySelectorAll('.prompt-chip').forEach(el=>el.addEventListener('click',()=>{$('#promptInput').value=el.textContent;$('#promptInput').focus();}));
$('#newChat').onclick=()=>{state.messages=[];state.lastAssistant='';$('#chatMessages').innerHTML='<div class="welcome" id="welcome"><div class="welcome-icon">✦</div><h3>Ready when you are.</h3><p>Ask a question, share an idea or start building something.</p><div class="prompt-grid"><button class="prompt-chip">Explain a difficult topic simply</button><button class="prompt-chip">Build a responsive website</button><button class="prompt-chip">Help debug my code</button><button class="prompt-chip">Design a Roblox game concept</button></div></div>';document.querySelectorAll('.prompt-chip').forEach(el=>el.onclick=()=>{$('#promptInput').value=el.textContent;});};
$('#exportChat').onclick=()=>{if(!state.messages.length)return toast('There is no conversation to export yet.');const content=state.messages.map(m=>`## ${m.role==='user'?'You':moduleInfo[state.module].name}\n\n${m.text}`).join('\n\n---\n\n');downloadFile('zenvix-chat.md',content,'text/markdown');};
function downloadFile(name,content,type){const a=document.createElement('a');const url=URL.createObjectURL(new Blob([content],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('#fileInput').onchange=async e=>{const f=e.target.files[0];if(!f)return;if(f.size>8*1024*1024){toast('Please choose a file under 8 MB.');e.target.value='';return;}state.attachment=f;$('#attachmentPreview').textContent=`Attached: ${f.name} · ${(f.size/1024).toFixed(0)} KB`;};
async function connectPuter(){try{if(!window.puter)throw new Error('Puter service did not load. Check your connection.');await puter.auth.signIn();$('#puterState').innerHTML='<i style="background:#67d8a5"></i> AI connected';toast('AI account connected.');}catch(e){toast(e.message||'Could not connect AI account.');}}
$('#signInBtn').onclick=connectPuter;
$('#mobileMenu').onclick=()=>{$('.topbar').classList.toggle('nav-open');};
document.querySelectorAll('.topbar nav a').forEach(a=>a.addEventListener('click',()=>$('.topbar').classList.remove('nav-open')));
async function runChat(prompt){if(state.busy)return;if(!window.puter)return toast('AI service is unavailable. Refresh and try again.');try{if(!(await puter.auth.isSignedIn()))await puter.auth.signIn();$('#puterState').innerHTML='<i style="background:#67d8a5"></i> AI connected';}catch(e){return toast('Please connect your AI account first.');}
 state.busy=true;$('#sendBtn').disabled=true;const userText=prompt+(state.attachment?`\n\n[Attached file: ${state.attachment.name}]`:'');state.messages.push({role:'user',text:userText});addMessage('user',prompt+(state.attachment?`\n[Attached: ${state.attachment.name}]`:''));const pending=addMessage('assistant','Thinking…');pending.querySelector('.message-body').classList.add('typing');
 try{
  let answer='';let generatedImage=null;
  const imageIntent=/\b(generate|create|make|draw)\b.{0,45}\b(image|picture|illustration|artwork)\b/i.test(prompt);
  if(imageIntent&&typeof puter.ai.txt2img==='function'){
    const img=await puter.ai.txt2img(prompt);generatedImage=img?.src||img?.toDataURL?.()||null;answer=generatedImage?'Image generated.':'Image generation returned no image.';
    if(generatedImage){pending.querySelector('.message-body').classList.remove('typing');pending.querySelector('.message-body').innerHTML='<p>'+escapeHTML(answer)+'</p>';const el=document.createElement('img');el.className='image-output';el.src=generatedImage;el.alt='Generated image';pending.querySelector('.message-body').append(el);}
  }else{
    const history=state.messages.slice(-12).map(m=>({role:m.role,content:m.text}));
    const messages=[{role:'system',content:moduleInfo[state.module].system},...history];
    if(state.attachment&&state.attachment.type.startsWith('image/')){
      const data=await fileToDataURL(state.attachment);messages[messages.length-1]={role:'user',content:[{type:'text',text:prompt},{type:'image_url',image_url:{url:data}}]};
    } else if(state.attachment){const fileText=await state.attachment.text();messages[messages.length-1].content=prompt+'\n\nAttached file contents:\n'+fileText.slice(0,30000);}
    const response=await puter.ai.chat(messages,{model:'gpt-4o-mini'});
    answer=typeof response==='string'?response:(response?.message?.content??response?.text??JSON.stringify(response));
    if(Array.isArray(answer))answer=answer.map(x=>x.text||'').join('\n');
    pending.querySelector('.message-body').classList.remove('typing');pending.querySelector('.message-body').innerHTML=formatText(answer);
    const actions=document.createElement('div');actions.className='message-actions';const cp=document.createElement('button');cp.className='mini-action';cp.textContent='Copy';cp.onclick=()=>navigator.clipboard?.writeText(answer).then(()=>toast('Copied'));actions.append(cp);pending.querySelector('.message-body').append(actions);addCodeTools(pending.querySelector('.message-body'),answer);
  }
  state.messages.push({role:'assistant',text:answer});state.lastAssistant=answer;
 }catch(e){pending.querySelector('.message-body').classList.remove('typing');pending.querySelector('.message-body').textContent='Something went wrong: '+(e.message||'AI request failed.');toast('AI request failed. Check your connection or account limits.');}
 finally{state.attachment=null;$('#fileInput').value='';$('#attachmentPreview').textContent='';state.busy=false;$('#sendBtn').disabled=false;$('#chatMessages').scrollTop=$('#chatMessages').scrollHeight;}
}
function fileToDataURL(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file);});}
$('#chatForm').onsubmit=e=>{e.preventDefault();const p=$('#promptInput').value.trim();if(!p)return;$('#promptInput').value='';runChat(p);};
$('#promptInput').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#chatForm').requestSubmit();}});

// Roblox OAuth account connection: server-side session only; no Roblox credentials in the browser.
async function robloxRequest(path,options={}){const r=await fetch(path,{credentials:'same-origin',...options});const data=await r.json().catch(()=>({}));if(!r.ok)throw new Error(data.error||'Roblox request failed');return data;}
function showRoblox(user,resources=[]){$('#robloxName').textContent=user?.name||'Roblox account';$('#robloxStatus').textContent=user?.sub?'Connected via Roblox OAuth':'Not connected';$('#robloxAvatar').textContent=(user?.name||'R').slice(0,1).toUpperCase();$('#robloxPill').textContent=user?.sub?'CONNECTED':'OFFLINE';$('#robloxPill').classList.toggle('online',!!user?.sub);$('#robloxConnect').classList.toggle('hidden',!!user?.sub);$('#robloxRefresh').classList.toggle('hidden',!user?.sub);$('#robloxDisconnect').classList.toggle('hidden',!user?.sub);const box=$('#robloxResources');box.innerHTML='';if(!user?.sub){box.innerHTML='<p>Connect your Roblox account to view the resources it authorizes.</p>';return;}if(!resources.length){box.innerHTML='<p>No authorized experiences were returned. Check the permissions approved in Roblox.</p>';return;}resources.forEach((r,i)=>{const row=document.createElement('div');row.className='resource-item';const name=document.createElement('span');name.textContent=r.name||r.universeId||r.id||`Resource ${i+1}`;const id=document.createElement('small');id.textContent=r.universeId||r.id||'';row.append(name,id);box.append(row);});}
async function loadRoblox(){try{const d=await robloxRequest('/api/roblox/status');if(d.connected){const x=await robloxRequest('/api/roblox/resources');showRoblox(d.user,x.resources||[]);}else showRoblox(null);}catch(e){showRoblox(null);}}
$('#robloxConnect').onclick=async()=>{try{const d=await robloxRequest('/api/roblox/login');if(d.url)location.href=d.url;else throw new Error('OAuth URL was not returned');}catch(e){toast(e.message+' Add Roblox OAuth environment variables in Vercel.');}};
$('#robloxRefresh').onclick=async()=>{try{const d=await robloxRequest('/api/roblox/resources');showRoblox((await robloxRequest('/api/roblox/status')).user,d.resources||[]);toast('Roblox resources refreshed.');}catch(e){toast(e.message);}};
$('#robloxDisconnect').onclick=async()=>{try{await robloxRequest('/api/roblox/disconnect',{method:'POST'});showRoblox(null);toast('Roblox account disconnected.');}catch(e){toast(e.message);}};
const params=new URLSearchParams(location.search);if(params.get('roblox')==='connected'){toast('Roblox account connected.');history.replaceState({},'',location.pathname+'#creator');}if(params.get('roblox')==='error'){toast('Roblox connection could not be completed.');history.replaceState({},'',location.pathname+'#creator');}
loadRoblox();

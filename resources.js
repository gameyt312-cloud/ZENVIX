const {authorizedSession}=require('../../lib/roblox');
module.exports=async(req,res)=>{
 if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
 try{
  const s=await authorizedSession(req,res);
  if(!s)return res.status(401).json({error:'Roblox account is not connected'});
  const body=new URLSearchParams({token:s.access_token,client_id:process.env.ROBLOX_CLIENT_ID,client_secret:process.env.ROBLOX_CLIENT_SECRET});
  const r=await fetch('https://apis.roblox.com/oauth/v1/token/resources',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body});
  const data=await r.json().catch(()=>({}));
  if(!r.ok)return res.status(r.status).json({error:data.error_description||data.message||'Could not load authorized Roblox resources'});
  const infos=Array.isArray(data.resource_infos)?data.resource_infos:[];
  const resources=[];
  for(const info of infos){
   const owner=info.owner||{};
   for(const [type,group] of Object.entries(info.resources||{})){
    for(const id of (group?.ids||[]))resources.push({type,id,owner:owner.id||'',ownerType:owner.type||''});
   }
  }
  return res.status(200).json({resources,resourceInfos:infos});
 }catch(e){return res.status(500).json({error:'Could not load authorized Roblox resources'});}
};

const {authorizedSession}=require('../../lib/roblox');
module.exports=async(req,res)=>{if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});try{const s=await authorizedSession(req,res);if(!s)return res.status(200).json({connected:false});return res.status(200).json({connected:true,user:s.user});}catch(e){return res.status(200).json({connected:false});}};

const buckets = new Map();
export default async function handler(req,res){
  res.setHeader("Cache-Control","no-store");
  if(req.method!=="POST"){res.setHeader("Allow","POST");return res.status(405).json({error:"Method not allowed"})}
  if(!process.env.RESEND_API_KEY||!process.env.CONTACT_FROM||!process.env.CONTACT_TO)return res.status(503).json({error:"Email delivery is not configured"});
  const allowed=process.env.CONTACT_ORIGIN||"https://youssef-ashry-portfolio.vercel.app";
  if(req.headers.origin!==allowed)return res.status(403).json({error:"Invalid origin"});
  if(!String(req.headers["content-type"]||"").includes("application/json"))return res.status(415).json({error:"Expected JSON"});
  let body;try{body=typeof req.body==="string"?JSON.parse(req.body):req.body}catch{return res.status(400).json({error:"Invalid JSON"})}
  if(!body||typeof body!=="object")return res.status(400).json({error:"Invalid message"});
  const {name,email,message,website}=body;
  if(website)return res.status(400).json({error:"Invalid submission"});
  if(typeof name!=="string"||typeof email!=="string"||typeof message!=="string"||!name.trim()||name.length>100||email.length>254||!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(email)||!message.trim()||message.length>4000)return res.status(400).json({error:"Check your message"});
  const now=Date.now();for(const [key,val] of buckets)if(val.until<now)buckets.delete(key);
  const ip=String(req.headers["x-forwarded-for"]||req.socket?.remoteAddress||"unknown").split(",")[0].trim();
  const bucket=buckets.get(ip)||{count:0,until:now+600000};
  if(bucket.count>=3||buckets.size>=2000)return res.status(429).json({error:"Please wait before trying again"});
  bucket.count++;buckets.set(ip,bucket);
  try{
    const result=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+process.env.RESEND_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({from:process.env.CONTACT_FROM,to:[process.env.CONTACT_TO],reply_to:email,subject:"Portfolio inquiry",text:"Name: "+name+"\nEmail: "+email+"\n\n"+message}),signal:AbortSignal.timeout(10000)});
    if(!result.ok)return res.status(502).json({error:"Delivery provider rejected the message"});
    return res.status(200).json({ok:true});
  }catch{return res.status(502).json({error:"Delivery unavailable"})}
}

import {person} from "../../../data/portfolio"
const attempts=new Map<string,number>()
const fail=(status:number)=>new Response(null,{status})
export async function POST(req:Request){
 const {RESEND_API_KEY,CONTACT_FROM,SITE_URL}=process.env
 if(SITE_URL&&req.headers.get("origin")!==new URL(SITE_URL).origin)return fail(403)
 if(Number(req.headers.get("content-length"))>30000)return fail(413)
 try{
  const data=await req.formData()
  const [name,email,subject,message]=["name","email","subject","message"].map(k=>String(data.get(k)||"").trim())
  if(data.get("website")||[name,email,subject].some(v=>!v||v.length>150||/[\r\n]/.test(v))||
   !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||message.length<5||message.length>4000)return fail(400)
  if(!person.email||!RESEND_API_KEY||!CONTACT_FROM)return fail(503)
  const ip=req.headers.get("x-real-ip")||"local"
  const now=Date.now()
  for(const [key,time] of attempts)if(now-time>30000)attempts.delete(key)
  if(attempts.has(ip))return fail(429)
  attempts.set(ip,now)
  const response=await fetch("https://api.resend.com/emails",{
   method:"POST",headers:{Authorization:"Bearer "+RESEND_API_KEY,"Content-Type":"application/json"},
   signal:AbortSignal.timeout(10000),
   body:JSON.stringify({from:CONTACT_FROM,to:[person.email],reply_to:email,subject,text:name+" <"+email+">\n\n"+message})
  })
  if(!response.ok||!(await response.json()).id)return fail(502)
  return Response.json({accepted:true})
 }catch{return fail(502)}
}

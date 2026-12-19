"use client"
import {useState} from "react"
import {Copy,Send} from "lucide-react"
import {person as p} from "../data/portfolio"
import {Social} from "./chrome"

export default function Contact({configured}:{configured:boolean}){
 const [busy,setBusy]=useState(false)
 const [notice,notify]=useState("")
 const [message,set]=useState("")
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault()
  if(busy)return
  const form=e.currentTarget
  const data=new FormData(form)
  if(["name","subject","message"].some(key=>!String(data.get(key)).trim())||
     String(data.get("message")).trim().length<5){
   set("Enter your full name, a subject and at least five characters in your message.")
   return
  }
  if(!configured){
   set("Online delivery is unavailable. Please use the email link.")
   return
  }
  setBusy(true)
  set("Sending…")
  try{
   const response=await fetch("/api/contact",{method:"POST",body:data})
   if(response.status===429){set("Please wait 30 seconds before sending again.");return}
   if(!response.ok||!(await response.json()).accepted)throw Error()
   set("Your message was accepted for delivery. Thank you!")
   form.reset()
  }catch{set("Message could not be sent. Check your details and try again later.")}
  finally{setBusy(false)}
 }
 return <div className="about"><div>
 <p>I&apos;m open to internship opportunities, collaborations and conversations about technology and software engineering.</p>
 <p>{p.location}</p>
 <Social/>
 {([["Email",p.email,"mailto:"],["Phone",p.phone,"tel:"]] as const).map(([label,value,prefix])=>
 <div className="contactLine" key={label}>
 <a href={prefix+value}>{value}</a>
 <button aria-label={"Copy "+label} title={"Copy "+label} data-copy={value} onClick={async()=>{
  try{await navigator.clipboard.writeText(value);notify(label+" copied.")}
  catch{notify("Copy manually: "+value)}
 }}><Copy/></button></div>)}
 <p role="status">{notice}</p></div>
 <form className="card grid gap-4" onSubmit={submit}>
 <label>Full Name<input name="name" autoComplete="name" required maxLength={150} pattern=".*\S.*"/></label>
 <label>Email Address<input name="email" type="email" autoComplete="email" required maxLength={150} pattern=".+@.+\..+" title="Enter an address such as name@example.com"/></label>
 <label>Subject<input name="subject" required maxLength={150} pattern=".*\S.*"/></label>
 <label hidden>Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
 <label>Message<textarea required minLength={5} maxLength={4000} name="message"/></label>
 <button className="btn primary" disabled={busy}>{busy?"Sending…":"Send Message"}<Send/></button>
 <p role="status">{message||(!configured?"Online delivery is offline. Please contact me by email.":"")}</p>
 </form></div>
}

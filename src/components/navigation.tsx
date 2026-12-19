"use client"
import {useEffect,useRef,useState} from "react"
import {useTheme} from "next-themes"
import {ArrowUp,FileText,Command,Menu,Moon,Sun,X} from "lucide-react"
import {motion,useScroll} from "motion/react"
import Image from "next/image"
import {profile} from "@/data/portfolio"

const sections=["Home","About","Skills","Projects","Journey","Contact"]
export function Navigation({resume}:{resume:string}){
 const [active,setActive]=useState("Home")
 const [menu,setMenu]=useState(false)
 const [search,setSearch]=useState("")
 const [top,setTop]=useState(false)
 const dialog=useRef<HTMLDialogElement>(null)
 const {resolvedTheme,setTheme}=useTheme()
 const {scrollYProgress}=useScroll()
 useEffect(()=>{
  function scroll(){
   const visible=sections.filter(label=>{
    const element=document.getElementById(label.toLowerCase())
    return element && element.getBoundingClientRect().top<=150
   })
   setActive(window.scrollY+innerHeight>=document.documentElement.scrollHeight-3?"Contact":visible.at(-1)??"Home")
   setTop(scrollY>600)
  }
  function key(e:KeyboardEvent){
   if(e.key==="Escape")setMenu(false)
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){
    e.preventDefault()
    dialog.current?.showModal()
   }
  }
  scroll()
  window.addEventListener("scroll",scroll)
  window.addEventListener("keydown",key)
  return ()=>{window.removeEventListener("scroll",scroll);window.removeEventListener("keydown",key)}
 },[])
 function link(label:string){
  return <a key={label} aria-current={active===label?"location":undefined} href={"#"+label.toLowerCase()} onClick={()=>{setMenu(false);dialog.current?.close()}}>{label}</a>
 }
 const matches=[...sections,"Now","Beyond"].filter(s=>s.toLowerCase().includes(search.trim().toLowerCase()))
 return <header>
  <a className="sr-only focus:not-sr-only focus:absolute focus:bg-black focus:text-white focus:p-3" href="#about">Skip introduction</a>
  <motion.div className="progress" style={{scaleX:scrollYProgress}}/>
  <div className="wrap flex items-center justify-between">
   <a href="#home" aria-label={profile.name+" home"} onClick={()=>setMenu(false)}><Image src="/monogram.svg" alt="" width={51} height={40} unoptimized/></a>
   <nav className={menu?"open":""}>{sections.map(link)}</nav>
   <div className="flex items-center gap-2">
    {resume&&<a className="view" href={resume} target="_blank" rel="noopener noreferrer"><FileText size={16}/>Resume</a>}
    <button className="shortcut" aria-label="Command palette" onClick={()=>dialog.current?.showModal()}><Command size={15}/> K</button>
    <button aria-label="Toggle colour theme" onClick={()=>setTheme(resolvedTheme==="dark"?"light":"dark")}><Sun className="sun"/><Moon className="moon"/></button>
    <button className="hamburger" aria-expanded={menu} aria-label="Navigation menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
   </div>
  </div>
  <dialog ref={dialog} aria-label="Command palette" onClose={()=>setSearch("")}>
   <div className="flex gap-3"><input aria-label="Find a section" placeholder="Find a section…" value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")dialog.current?.querySelector("a")?.click()}}/><button aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button></div>
   {matches.length?matches.map(link):<p>No matches</p>}
  </dialog>
  {top&&<a className="top" aria-label="Back to top" href="#home"><ArrowUp/></a>}
 </header>
}
export function Clock(){
 const [time,setTime]=useState("")
 useEffect(()=>{
  const formatter=new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",second:"2-digit"})
  function update(){setTime(formatter.format(new Date()))}
  update()
  const timer=setInterval(update,1000)
  return ()=>clearInterval(timer)
 },[])
 return <span className="tabular-nums">{time} IST</span>
}

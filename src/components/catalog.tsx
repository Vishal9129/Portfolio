"use client"
import Image from "next/image"
import {useRef,useState} from "react"
import {CodeXml,Play,X} from "lucide-react"
import {SiC,SiCplusplus,SiGit,SiGithub,SiReact,SiJavascript,SiDocker,SiHtml5,SiNextdotjs,SiPython,SiTypescript,SiLinux,SiNodedotjs,SiPostgresql,SiMongodb,SiExpress} from "react-icons/si"
import type {IconType} from "react-icons"
import {skills,type Project} from "@/data/portfolio"


const logos:Record<string,IconType>={C:SiC,"C++":SiCplusplus,"Advanced C++":SiCplusplus,Git:SiGit,GitHub:SiGithub,React:SiReact,JavaScript:SiJavascript,Docker:SiDocker,HTML:SiHtml5,"Next.js":SiNextdotjs,Python:SiPython,TypeScript:SiTypescript,Linux:SiLinux,"Node.js":SiNodedotjs,PostgreSQL:SiPostgresql,MongoDB:SiMongodb,"Express.js":SiExpress}

function Filter({options,value,select}:{options:string[],value:string,select:(s:string)=>void}){
 return <div className="flex flex-wrap gap-2 mb-6">{options.map(option=><button key={option} aria-pressed={option===value} onClick={()=>select(option)}>{option}</button>)}</div>
}
export function Skills(){
 const groups:Record<string,string[]>=skills
 const [group,setGroup]=useState(Object.keys(groups)[0])
 return <><Filter options={Object.keys(groups)} value={group} select={setGroup}/>
 <div className="tiles">{groups[group].map(name=>{
  const Icon=logos[name]??CodeXml
  return <div className="card" key={name}><Icon aria-hidden size={25}/>{name}</div>
 })}</div></>
}
export function Projects({items}:{items:Project[]}){
 const [filter,setFilter]=useState("All")
 const groups=[...new Set(items.map(p=>p.status))]
 const statuses=groups.filter((s):s is NonNullable<Project["status"]>=>s!==undefined)
 return <>
 {groups.length>1&&<Filter options={["All",...statuses]} value={filter} select={setFilter}/>}
 {groups.filter(s=>filter==="All"||filter===s).map(status=><div key={status??"unspecified"} className="grid gap-4 mb-6">
 {items.filter(p=>p.status===status).map(p=><article key={p.title} className="card project">
 <ProjectContent project={p}/>
 </article>)}</div>)}</>
}

function ProjectContent({project:p}:{project:Project}){
 const modal=useRef<HTMLDialogElement>(null)
 const player=useRef<HTMLVideoElement>(null)
 const cover=p.video?p.poster:p.image
 const open=()=>modal.current?.showModal()
 const image=cover&&<Image src={cover} width={700} height={490} alt={p.video?"":p.title+" preview"}/>
 return <>
 {p.video?<button className="preview" onClick={open} aria-label={"Watch "+p.title+" demo"}>
  {image||<video muted playsInline preload="metadata" src={p.video+"#t=0.1"} aria-hidden/>}<Play/>
 </button>:image}
 <div><small>{p.status??"Featured project"}</small><h3>{p.title}</h3><p>{p.description}</p>
 <ul className="stack">{p.stack?.map(item=><li key={item}>{item}</li>)}</ul>
 <div className="flex flex-wrap gap-2">
 {p.video&&<button onClick={open}>Watch Demo</button>}
 {p.repo&&<a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer">View Source Code ↗</a>}
 {p.demo&&<a className="btn" href={p.demo} target="_blank" rel="noopener noreferrer">Live Demo ↗</a>}
 </div>
 <details><summary>Project details</summary>
 <p>{[p.status,...(p.stack??[])].filter(Boolean).join(" · ")}</p>
 {p.repo&&<p>Repository · {p.repo.split("/").pop()}</p>}
 {p.problem&&<p>{p.problem}</p>}{p.study&&<p>{p.study}</p>}
 {p.features?.map(feature=><p key={feature}>{feature}</p>)}</details>
 </div>
 {p.video&&<dialog className="demo" ref={modal} aria-label={p.title+" demonstration"}
 onClose={()=>{const v=player.current;if(v){v.pause();v.currentTime=0}}}>
 <button aria-label="Close demo" onClick={()=>modal.current?.close()}><X/></button>
 <video ref={player} controls playsInline preload="none" poster={cover} src={p.video} aria-label={p.title} tabIndex={0} onKeyDown={e=>{
  const video=e.currentTarget
  if(e.key==="k"){if(video.paused)void video.play();else video.pause()}
  if(e.key==="m")video.muted=!video.muted
 }}/>
 </dialog>}
 </>
}

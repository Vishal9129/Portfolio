"use client"
import {useEffect,useState} from "react"
import {person as p} from "../data/portfolio"
import {Reveal} from "./chrome"

export default function Activity(){
 const [stats,set]=useState<Record<string,number>>({})
 const [status,report]=useState("Loading activity…")
 useEffect(()=>{
  if(!p.github&&!p.leetcode)return
  fetch("/api/activity").then(async res=>{
   if(!res.ok)throw Error()
   const values=await res.json()
   set(values)
   report(Object.keys(values).length?"":"No public statistics available.")
  }).catch(()=>report("Activity is temporarily unavailable."))
 },[])
 if(!p.github&&!p.leetcode)return null
 return <Reveal id="activity" title="Coding activity"><p role="status">{status}</p>
 <div className="tiles">{Object.entries(stats).map(([key,value])=><article className="card" key={key}>{key}<h3>{value}</h3></article>)}</div></Reveal>
}

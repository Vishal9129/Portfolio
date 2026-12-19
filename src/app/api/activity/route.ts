import {person} from "../../../data/portfolio"

export const revalidate=3600
export const dynamic="force-static"

export async function GET(){
 const stats:Record<string,number>={}
 function add(key:string,value:unknown){
  if(typeof value==="number"&&Number.isFinite(value)&&value>=0)stats[key]=value
 }
 const {GITHUB_TOKEN,LEETCODE_STATS_URL}=process.env
 const login=person.github.split("/").filter(Boolean).at(-1)
 const jobs:Promise<void>[]=[]
 async function request(url:string,options:RequestInit={}){
  const response=await fetch(url,{...options,signal:AbortSignal.timeout(6000),next:{revalidate:3600}})
  if(!response.ok)throw Error()
  return response.json()
 }
 if(login){
  const headers:Record<string,string>=GITHUB_TOKEN?{Authorization:"Bearer "+GITHUB_TOKEN}:{}
  jobs.push(request("https://api.github.com/users/"+encodeURIComponent(login),{headers}).then(user=>{
   add("Public repositories",user.public_repos)
   add("GitHub followers",user.followers)
  }))
  if(GITHUB_TOKEN)jobs.push(request("https://api.github.com/graphql",{
   method:"POST",headers:{...headers,"Content-Type":"application/json"},
   body:JSON.stringify({query:"query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions}} pullRequests(first:100,states:MERGED,orderBy:{field:UPDATED_AT,direction:DESC}){nodes{repository{isPrivate owner{login}}}}}}",variables:{login}})
  }).then(result=>{
   const user=result.data?.user
   add("GitHub contributions · past year",user?.contributionsCollection?.contributionCalendar?.totalContributions)
   const nodes=user?.pullRequests?.nodes
   if(Array.isArray(nodes))add("External public PRs · last 100 merges",nodes.filter(n=>n?.repository?.isPrivate===false&&n.repository.owner.login.toLowerCase()!==login.toLowerCase()).length)
  }))
 }
 if(person.leetcode&&LEETCODE_STATS_URL)jobs.push(request(LEETCODE_STATS_URL).then(data=>{
  add("LeetCode solved",data.solved)
  add("Contest rating",data.rating)
  add("Coding streak · days",data.streak)
 }))
 const results=await Promise.allSettled(jobs)
 if(results.length&&results.every(r=>r.status==="rejected"))return new Response(null,{status:503})
 return Response.json(stats)
}

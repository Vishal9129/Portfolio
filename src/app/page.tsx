import {hasResume} from "../lib/resume"
import Image from "next/image"
import {ArrowDownRight, ArrowUpRight,MapPin,FileText,Download,Clock3,GraduationCap,BookOpen,Dumbbell,Brain,MessagesSquare,Target} from "lucide-react"
import {person as p,education,experience,showScores,certifications,achievements} from "../data/portfolio"
import {Social,Reveal} from "../components/chrome"
import {Navigation,Clock} from "../components/navigation"
import {projects,showPlanned} from "../data/portfolio"
import {Skills,Projects} from "../components/catalog"
import Contact from "../components/contact"
import Activity from "../components/activity"

export default function Home(){
 const resume=hasResume()?p.resume:""
 const credentials=[...certifications,...achievements]
 const profile={"@context":"https://schema.org","@type":"Person",name:p.name,description:p.intro,url:process.env.SITE_URL,sameAs:[p.github,p.linkedin,p.leetcode].filter(Boolean)}
 return <>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(profile).replaceAll("<","\\u003c")}}/>
 <Navigation resume={resume}/>
 <main>
 <section id="home" className="hero wrap">
   <div className="copy">
    {p.available && <span className="badge"><i/>Available for internships</span>}
    <p className="hello">Hello, I&apos;m</p>
    <h1>{p.name}<span>.</span></h1>
    <h2>{p.title}.</h2>
    <p className="intro">{p.intro}</p>
    <div className="flex flex-wrap gap-3">
      <a className="btn primary" href="#projects">Explore My Work <ArrowDownRight/></a>
      {resume && <a className="btn" href={resume} download>Download Resume <Download/></a>}
      <a className="btn" href="#contact">Get In Touch <ArrowUpRight/></a>
    </div>
    <div className="meta"><MapPin/>{p.location}<Social/></div>
    {resume&&<a className="view" href={resume} target="_blank" rel="noopener noreferrer"><FileText size={18}/>View Resume</a>}
   </div>
   <Image priority className={p.photo?"portrait":"core"} width={1254} height={1254} sizes="(max-width: 480px) 89vw, 420px" src={p.photo||"/core.svg"} alt={p.photo?p.name:""}/>
   <a className="scroll" href="#about"><span/> Scroll to explore</a>
 </section>
 <Reveal id="about" title="About me">
   <div className="about"><div>{p.bio.map(line=><p key={line}>{line}</p>)}</div>
   <div className="facts">
    <article className="card"><MapPin/>{p.location}</article><article className="card"><Clock3/><Clock/></article>
    <article className="card"><GraduationCap/>BCA undergraduate<small>{p.duration}</small></article>
    <article className="card">{p.title}<small>{p.available?"Open to internships":p.region}</small></article>
    <article className="card">Currently learning<small>{p.now[0]}</small></article>
    <article className="card">Personal interests<small>{p.interests.slice(0,2).join(" · ")}</small></article>
    <article className="card">Career goals<small>{p.goal}</small></article>
   </div></div>
 </Reveal>
 <Reveal id="skills" title="Technical skills"><Skills/></Reveal>
 <Reveal id="projects" title="Featured projects"><Projects items={projects.filter(item=>showPlanned||item.status!=="Planned")}/></Reveal>
 <Reveal id="journey" title="My journey">
 <div className="timeline">{[...education,...experience].sort((a,b)=>a.year-b.year).map(e=>
 <details className="event" open={e.year===2026} key={e.year+e.title}><summary><b>{e.year}</b> {e.title}</summary>
 <p>{e.detail} {showScores&&e.score}</p></details>)}</div>
 </Reveal>
 <Activity/>
 <Reveal id="now" title="Now"><ul className="grid md:grid-cols-2 gap-x-10">{p.now.map(item=><li key={item}>{item}</li>)}</ul>
 <p className="mt-6">Career interests · {p.career.join(" / ")}</p></Reveal>
 {!!credentials.length&&<Reveal id="credentials" title="Certifications and achievements"><div className="tiles">{credentials.map(c=><article className="card" key={c.name}>
 {c.image&&<Image width={500} height={350} src={c.image} alt={c.name}/>}<h3>{c.name}</h3>{c.issuer} · {c.date} {c.id}
 {c.url&&<a href={c.url}>Verify credential ↗</a>}</article>)}</div></Reveal>}
 <Reveal id="beyond" title="Beyond code"><ul className="tiles">{p.interests.map((item,i)=>{
 const Icon=[Dumbbell,Brain,BookOpen,MessagesSquare,Target][i]||Target
 return <li className="card" key={item}><Icon/>{item}</li>
 })}</ul></Reveal>
 <Reveal id="contact" title="Let's Build Something Meaningful."><Contact configured={Boolean(p.email&&process.env.RESEND_API_KEY&&process.env.CONTACT_FROM)}/></Reveal>
 </main>
 <footer className="wrap">© {new Date().getFullYear()} {p.name}<Social/><a href="#home">Back to top ↑</a></footer>
 </>
}

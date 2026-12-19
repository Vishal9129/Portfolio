import {Mail,Phone} from "lucide-react"
import {person as p} from "../data/portfolio"

function Github(){
 return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49.99.11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.31c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"/></svg>
}

function Linkedin(){
 return <svg viewBox="0 0 24 24" aria-hidden="true">
  <rect width="24" height="24" rx="2.3" fill="#0A66C2"/>
  <circle cx="5.35" cy="5.4" r="2.05" fill="white"/>
  <path fill="white" d="M3.6 9h3.5v11.4H3.6zM9.35 9h3.4v1.56h.05c.47-.89 1.63-1.84 3.36-1.84 3.6 0 4.27 2.37 4.27 5.46v6.22h-3.55v-5.52c0-1.32-.03-3.02-1.84-3.02-1.84 0-2.13 1.44-2.13 2.92v5.62H9.35z"/>
 </svg>
}

function Whatsapp(){
 return <svg viewBox="0 0 24 24" aria-hidden="true">
  <path fill="#20b85a" d="M1 23l1.55-5.6a11 11 0 1 1 4.13 4.1Z"/>
  <path fill="white" d="M8.1 5.9c.4 0 .65.06.85.55l1.22 2.92c.18.45-.08.82-.35 1.15l-.8.95c-.16.19-.19.37-.04.62a10 10 0 0 0 4.65 4c.33.14.54.12.76-.14l1.28-1.58c.23-.29.47-.34.8-.2l2.81 1.34c.32.15.48.24.5.46.04.46-.12 1.52-.55 2.02-.47.56-1.78 1.33-2.98 1.23-1.5-.12-4.22-1.06-6.85-3.42-2.1-1.89-4.05-4.63-4.05-6.74 0-1.48.76-2.45 1.25-2.89.29-.25.57-.27.84-.27Z" transform="translate(1.2 1) scale(.87)"/>
 </svg>
}

const links = [
 [p.github,Github,"GitHub"],[p.linkedin,Linkedin,"LinkedIn"],
 [p.whatsapp,Whatsapp,"WhatsApp"],["mailto:"+p.email,Mail,"Email"],["tel:"+p.phone,Phone,"Call"]
] as const

export function Social(){
 return <div className="social">{links.map(([url,Icon,label])=>
  <a key={label} href={url} aria-label={label} title={label}
   target={url.startsWith("https:")?"_blank":undefined} rel="noopener noreferrer"><Icon aria-hidden/></a>)}</div>
}
export function Reveal({id,title,children}:{id:string,title:string,children:React.ReactNode}){
 return <section id={id} className="wrap"><small>VY / {id}</small><h2>{title}</h2>{children}</section>
}

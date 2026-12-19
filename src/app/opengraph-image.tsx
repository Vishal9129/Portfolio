import {ImageResponse} from "next/og"
import {person} from "../data/portfolio"
export const size={width:1200,height:630}
export default function Card(){
 return new ImageResponse(<div style={{display:"flex",flexDirection:"column",justifyContent:"center",background:"#080b15",color:"white",padding:100,width:"100%",height:"100%",fontSize:100}}>
 {person.name}.<div style={{fontSize:54,color:"#7195ff"}}>{person.title}</div></div>,size)
}

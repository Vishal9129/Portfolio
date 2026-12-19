import {GeistSans} from "geist/font/sans"
import {ThemeProvider} from "next-themes"
import {profile} from "@/data/portfolio"
import {origin} from "@/lib/site"
import "./globals.css"

const title=profile.name+" | "+profile.title
export const metadata={
 metadataBase:new URL(origin),title,description:profile.intro,
 openGraph:{title,description:profile.intro,type:"website"},
 twitter:{card:"summary_large_image"}
}
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en" suppressHydrationWarning className={GeistSans.className}><body>
 <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>{children}</ThemeProvider>
 </body></html>
}

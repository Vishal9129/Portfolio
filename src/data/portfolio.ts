export const person = {
  name: "Vishal Yadav", title: "Aspiring Software Engineer",
  location: "Prayagraj, Uttar Pradesh, India", region: "Uttar Pradesh", available: true,
  email: "vishalyadav9129330847@gmail.com", phone: "+919129330847",
  get whatsapp(){return "https://wa.me/"+this.phone.slice(1)},
  photo: "/images/linkdin.jpeg", resume: "/documents/Vishal_Yadav_Resume.pdf",
  github: "https://github.com/Vishal9129", linkedin: "https://www.linkedin.com/in/vishal-yadav-2a3051312/", leetcode: "", // Full public URLs
  intro: "I'm a computer applications undergraduate passionate about problem-solving, software development and building meaningful digital experiences. Currently strengthening my computer science fundamentals and exploring modern software engineering.",
  bio: [
    "I'm Vishal, a second-year Bachelor of Computer Applications student in Prayagraj. I got interested in programming because I wanted to understand what happens between writing a line of code and seeing it run.",
    "Today I’m building a foundation in programming, data structures and algorithms. I like working through small experiments to understand how software systems fit together and how they can solve everyday problems. I’m also exploring full-stack development and artificial intelligence.",
    "Outside programming, I train, read and study psychology. The same habit helps me in the gym and at my desk — practise consistently, pay attention to what changes and adjust."
  ],
  college: "United Institute of Management, Naini, Prayagraj",
  university: "Prof. Rajendra Singh (Rajju Bhaiya) University",
  degree: "Bachelor of Computer Applications", duration: "2025–2028 (expected)",
  goal: "Build meaningful software that scales and develop the skills to work with engineering teams around the world.",
  interests: ["Fitness and strength training","Psychology and human behaviour","Reading and continuous learning","Communication and articulation","Personal growth and discipline"],
  career: ["Software engineering","Full-stack development","DSA","AI and machine learning","System design","Cloud and DevOps","Open source"],
  now: ["Mastering C++ and problem-solving","Strengthening data structures and algorithms","Learning Git and GitHub","Understanding software engineering","Exploring full-stack web development","Improving English and communication skills","Developing discipline and consistency"]
}
export const skills = {
  "Foundations and current experience": ["C","C++","Object-oriented programming","Basic data structures and algorithms","Git","GitHub","Visual Studio Code"],
  "Currently learning": ["Problem solving","Advanced C++","Git and GitHub workflows","Software engineering fundamentals","Computer networks","Operating systems","Database management systems"],
  "Plan to explore": ["HTML","CSS","JavaScript","TypeScript","React","Next.js","Node.js","Express.js","Python","SQL","PostgreSQL","MongoDB","Linux","Docker","AWS","Artificial intelligence"]
}
export const showScores = true
export type Event = { year: number, title: string, detail: string, score?: string }
export const education: Event[] = [
  {year:2022,title:"High School · UP Board",detail:"Completed high school.",score:"80%"},
  {year:2024,title:"Intermediate · UP Board",detail:"Physics, Chemistry and Mathematics",score:"72%"},
  {year:2025,title:"Started "+person.degree,detail:person.college+" · "+person.university},
  {year:2026,title:"Second-year BCA student",detail:"Exploring programming, DSA, computer science fundamentals, Git, GitHub and software development."},
  {year:2028,title:"Expected BCA graduation",detail:person.duration}
]
export const experience: Event[] = []

type Credential = {
  name: string, issuer: string, date: string,
  id?: string, image?: string, url?: string
}
export const certifications: Credential[] = []
export const achievements: Credential[] = []

export type Project = {
  title:string, status?:"In Development"|"Planned"|"Completed", description:string,
  stack?:string[], image?:string, repo?:string, demo?:string, problem?:string,
  video?:string, poster?:string, features?:string[], study?:string
}
export const showPlanned = false
export const projects: Project[] = [
  {title:"Banking System",
   description:"I built a banking system in C to put core programming concepts into practice.",
   stack:["C"],repo:"https://github.com/Vishal9129/codeAlpha_BankingSystem"},
  {title:"Personal Portfolio Website",status:"In Development",image:"/portfolio.svg",
   description:"A personal space for my projects, skills and academic journey.",
   stack:["Next.js","TypeScript","Tailwind CSS","Motion"],
   problem:"How can I share my progress as a student while keeping plans clearly separate from finished work?",
   features:["Configurable project visibility","Project video support","Keyboard navigation and theme switching"],
   study:"I separated the content from the interface so I can update my skills and timeline in one place. Project status controls what appears publicly."},
  {title:"Student Management System using C++",status:"Planned",description:"Organise student records in C++.",stack:["C++"]},
  {title:"Data Structures and Algorithms Visualizer",status:"Planned",description:"Step through algorithms visually."},
  {title:"Personal Finance Tracker",status:"Planned",description:"Track spending and budgets."},
  {title:"Real-Time Chat Application",status:"Planned",description:"Explore instant messaging."},
  {title:"AI-Powered Interview Preparation Platform",status:"Planned",description:"Practise interview questions with guided feedback."}
]

export const profile = person

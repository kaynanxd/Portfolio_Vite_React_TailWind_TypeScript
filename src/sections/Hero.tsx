import heroBg from "@/assets/hero-bg.jpg";
import foto from "@/assets/perfil.png";
import { ChevronDown } from "lucide-react";
import { RevealOnScroll } from "@/layout/RevealOnScroll";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

import { ArrowRight, Download, Github,Twitter,Linkedin} from "lucide-react";

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "GraphQL",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Docker",
  "AWS",
  "Vercel",
  "Tailwind CSS",
  "Prisma",
  "Jest",
  "Cypress",
  "Figma",
  "Git",
  "GitHub Actions",
];

export const Hero = () => {
    return <section className="relative min-h-screen overflow-hidden ">

        <div className="absolute inset-0">
            <img src={heroBg} alt="Hero image" className="w-full h-full object-cover opacity-40"/>
        </div> 
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background">

        </div>
        {/* green dots*/}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(30)].map((_,_i)=>(
                <div className="absolute w-1.5 h-1.5 rounded-full opacity-60" style={{
                    backgroundColor:"#20B2A6",
                    left:`${Math.random()*100}%`,
                    top:`${Math.random()*100}%`,
                    animation: `slow-drift ${15+Math.random()*20}s ease-in-out infinite`,
                    animationDelay: `${Math.random()*5}s`
                }}
                     />
            ))}
        </div>
        


        {/*content*/}
        <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 items-center w-full mt-40 gap-15">
            {/*Texts*/}
            <div className="animate-fade-in px-10 ">
            <RevealOnScroll delay={200}>

                <div className="inline-flex bg-muted/40 text-primary rounded-full p-2 mb-10 border border-white/5">
                    <span>• Software Engineer • React Specialist</span>
                </div>
                <div className="text-6xl font-medium mb-10">
                    <span>
                        Crafting <span className="text-primary glow-text">digital</span>
                    </span>
                    <span><br />experiences with </span>
                    <span className="font-serif italic"><br />precision</span>
                </div>

                <div className="text-white/40 mb-10">
                    <span>Hi, im kaynan - a software engineer specializing in 
                        react next js typescript i build scalable perfgomane
                        web applicaitions that users love</span>
                </div>

                <div className="flex items-center gap-5 mb-10">
                    <button className="flex items-center px-8 p-5 bg-primary/80 rounded-full p-3 hover:bg-primary hover:scale-110 transition-all shadow-primary shadow-lg/30">Contact me <ArrowRight /> </button>
                    <AnimatedBorderButton>
                        <Download className="w-5 h-5" />
                        Download CV
                    </AnimatedBorderButton>
                </div>

                <div className="text-white/40 flex items-center gap-4 animate-fade-in">
                    <span> Follow me:</span>
                    {[
                        {icon: Github, href: "#"},
                        {icon: Linkedin, href: "#"},
                        {icon: Twitter, href: "#"},
                        
                        ].map((social,idx)=> (
                            <a key={idx} href={social.href} className="text-white/80 p-2 rounded-full glass hover:bg-primary/20 hover:scale-115 transition-all">{<social.icon />}</a>
                        ))}
                </div>
            </RevealOnScroll>
            </div>



            {/*photo*/}
            <RevealOnScroll delay={400}>
            <div className="animate-fade-in relative max-w-md mx-auto bg-primary/10 p-3 rounded-3xl glow-border">
            
                <div className="absolute inset-0 
                rounded-3xl bg-gradient-to-br 
                from-primary/30 via-transparent 
                to-primary/10 blur-2xl animate-pulse"
                />
                <img src={foto} className="rounded-xl aspect-[4/5] w-full object-cover"></img>

                <div className="flex items-center absolute -bottom-4 right-4 glass rounded-xl px-4 py-3 animate-float backdrop-blur-2xl">
                    <div className="mr-2 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span>Available for work</span>
                </div>

                    <div className="items-center absolute -top-4 left-4 glass rounded-xl px-4 py-3 animate-float">
                    <div className="text-2xl text-primary ">5+</div><div>Years Exp</div>
                </div>
            
            </div>
            </RevealOnScroll>
            
            {/*skills*/}
        </div>
    
        <div className="mt-20 animate-fade-in ">
            <RevealOnScroll delay={600}>
            <p className="text-sm text-muted-foreground mb-6 text-center">Tecnologhies i work</p>
            <div className="relative overflow-hidden">
                <div className="flex animate-marquee">
                    {[...skills, ...skills].map((skill,idx)=>(
                        <div key={idx} className="shrink-0 px-8 py-4">
                            <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">{skill}</span>
                        </div>

                    ))}
                </div>
            </div>
            </RevealOnScroll>
        </div>
                    
        <div
            className="absolute left-1/2
        animate-fade-in animation-delay-800 m"
        >
            <a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
            >
            <span className="text-xs uppercase tracking-wider">Scroll</span>
            <ChevronDown className="w-6 h-6 animate-bounce" />
            </a>
        </div>
    </div>   

    </section>
}
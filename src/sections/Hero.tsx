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
        


        {/* Content */}
        <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <RevealOnScroll delay={100}>
            <div className="space-y-8">
                <div className="animate-fade-in">
                
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary border border-white/5">
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    Software Engineer • React Specialist
                </span>
                </div>

                {/* Headline */}
                <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                    Crafting <span className="text-primary glow-text">digital</span>
                    <br />
                    experiences with
                    <br />
                    <span className="font-serif italic font-normal text-white">
                    precision.
                    </span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                    Hi, I'm Pedro Machado — a software engineer specializing in
                    React, Next.js, and TypeScript. I build scalable, performant web
                    applications that users love.
                </p>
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
            </div>
            </RevealOnScroll>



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
    
        {/* Skills Section */}
        <div className="mt-20 animate-fade-in animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Technologies I work with
          </p>
          <div className="relative overflow-hidden">
            <div
              className="absolute left-0 top-0 bottom-0 w-32
             bg-gradient-to-r from-background to-transparent z-10"
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-32
             bg-gradient-to-l from-background to-transparent z-10"
            />
            <div className="flex animate-marquee">
              {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="flex-shrink-0 px-8 py-4">
                  <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
                    
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 
      animate-fade-in animation-delay-800"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>

    </section>
}
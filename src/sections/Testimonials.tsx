import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";
import { RevealOnScroll } from "@/layout/RevealOnScroll";


const testimonials = [
  {
    quote:
      "Pedro is one of the most talented engineers I've worked with. His attention to detail and ability to translate complex requirements into elegant solutions is remarkable.",
    author: "Sarah Chen",
    role: "CTO, Tech Innovators Inc.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    quote:
      "Working with Pedro was a game-changer for our project. He delivered ahead of schedule with code quality that set a new standard for our team.",
    author: "Michael Rodriguez",
    role: "Product Manager, Digital Solutions",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
  {
    quote:
      "Pedro's expertise in React and TypeScript helped us rebuild our entire frontend in record time. His architectural decisions continue to pay dividends.",
    author: "Emily Watson",
    role: "Engineering Lead, StartUp Labs",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
  {
    quote:
      "Not only is Pedro technically brilliant, but he's also a fantastic communicator and team player. He elevated everyone around him.",
    author: "David Kim",
    role: "CEO, Innovation Hub",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
];


export const Testimonials = () => {

    const[activeIdx,setActiveIdx] = useState(0);
    const next = () => {
        setActiveIdx((prev)=> (prev+1) % testimonials.length)
    }

    const previous = () => { 
        setActiveIdx((prev)=> (prev-1 +testimonials.length) % testimonials.length)
    };


    return <section id="testimonials" className="py-32 relative overflow-hidden">
        <RevealOnScroll>
        <div className="absolute top-1/2 left-1/2
       w-[800px] h-[800px] bg-primary/5
        rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
      /><div/>
      <div className="container mx-auto px-6 relative z-10">
        <div className=" uppercase tracking-wide text-center text-xl text-primary mb-4">
            what people say
        </div>
        <div className=" text-center font-bold text-4xl text-primary">
            Kind Words From <span className="italic text-white font-light">amazing people.</span>
        </div>


        <div className="max-w-4xl mx-auto pt-20">
            <div className="relative">
                <div className="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in ">
                <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                    <Quote className="w-6 h-6 text-white "/>
                </div>
                <blockquote className="text-xl md:text-2xl font-medium leading-relaxed pt-4"> 
                    "{testimonials[activeIdx].quote}"
                </blockquote>
                    <div className="flex items-center gap-4  pt-6">
                        <img src={testimonials[activeIdx].avatar} alt={testimonials[activeIdx].author} className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20">
                        </img>
                        <div className="items-center gap-4">
                            <div className="font-semibold">
                                {testimonials[activeIdx].author}
                            </div>
                            <div className="text-sm text-muted-foreground">
                                {testimonials[activeIdx].role}
                            </div>
                        </div>

                    </div>
                
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">

                <button className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all " onClick={previous}>
                    <ChevronLeft/>
                </button>

                <div className="flex gap-2">
                    {testimonials.map((_, idx)=>
                    (
                        <button onClick={()=>setActiveIdx(idx)} className={`w-2 h-2 rounded-full transition-all ${idx===activeIdx ?"w-8 bg-primary":"bg-muted-foreground/30 hover:bg-muted-foreground/50"}`}/>
                    ))}
                </div>

                <button className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all " onClick={next}>
                    <ChevronRight/>
                </button>
            </div>

            </div>
        </div>
      </div>

    </RevealOnScroll>
    </section>
}
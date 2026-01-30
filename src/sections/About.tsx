import { Code2, Lightbulb, Rocket, Users } from "lucide-react";
import { RevealOnScroll } from "@/layout/RevealOnScroll";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

export const About = () => {
    return <section id="about">
        <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 items-center w-full py-20 gap-15 animate-fade-in">
            {/* textos esquerda */}
            <div>
              <RevealOnScroll delay={100}>
                <div className="text-primary">
                    ABOUT ME
                </div>

                <div className="text-4xl mt-8 ">
                    <span className="text-primary font-bold">Building the future,</span > <span className="italic">one component at time.</span>
                </div>

                <div className="mt-8 space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
                <p>
                    I'm a passionate software engineer with over 5 years of
                    experience crafting digital products that make a difference. My
                    journey started with a curiosity for how things work on the web,
                    and it has evolved into a deep expertise in modern frontend
                    technologies.
                </p>
                <p>
                    I specialize in React, Next.js, and TypeScript, building
                    everything from sleek landing pages to complex enterprise
                    applications. My approach combines technical excellence with a
                    keen eye for design and user experience.
                </p>
                <p>
                    When I'm not coding, you'll find me exploring new technologies,
                    contributing to open-source projects, or sharing knowledge with
                    the developer community.
                </p>
                </div>


                <div className="mt-8 mb-8 glass p-4 rounded-2xl glow-border animate-fade-in hover:-translate-y-1 border border-transparent hover:border-primary/30 transition-all">
                "My mission is to create digital experiences that are not just
                functional, but truly delightful — products that users love to
                use and developers love to maintain."
                </div>
                </RevealOnScroll>
            </div>
            {/* grid cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {highlights.map((item, idx) => (
            <RevealOnScroll key={idx} delay={250 + (idx * 100)}>
              <div
                className="glass p-6 rounded-2xl h-full hover:-translate-y-1 border border-transparent hover:border-primary/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
        </div>
    </div>                 
    </section>
}
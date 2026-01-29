import { Menu, X } from "lucide-react";
import { useState,useEffect } from "react";

const navLinks = [
    { href: "#about", label: "About"},
    { href: "#projects", label: "Projects"},
    { href: "#experience", label: "Experience"},
    { href: "#testimonials", label: "Testimonials"},
]

const contactLink = navLinks[navLinks.length - 1];


export const Navbar = () => {
    const [isMobileMenuOpen,setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    
    useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
    
    return (
        <header className={`fixed top-0 left-0 right-0  backdrop-blur-2xl z-50 ${isScrolled?"glass-strong" : "bg-transparent "}`}>

            <div className="flex items-center justify-between px-10 p-3" >
                {/*Desktop Title */}
                <a href="#" className="text-xl font-bold hover:text-primary">
                    PM<span className="text-2xl text-primary">.</span>
                </a>

                {/*Desktop Nav */}
                <div className={`hidden md:flex items-center justify-center gap-4 py-1 px-2 rounded-2xl text-muted-foreground ${isScrolled?"glass2" : "glass"}`}>
                    {navLinks.map((link, index)=>(
                        <a href={link.href} key={index} className="text-muted-foreground hover:text-foreground rounded-full py-2 px-4 hover:bg-surface">
                            {link.label}
                        </a>
                    ))}
                </div>
                
                {/*Confirmbutton */}
                <div className="hidden md:block bg bg-primary py-2 px-3 rounded-full shadow-primary/25 shadow-lg">
                    <button>
                        Contact me
                    </button>
                </div>
                {/*Mobile button */}
                <div className="md:hidden p-2 text-foreground" onClick={()=> setIsMobileMenuOpen((prev)=>!prev)}>
                    <button>
                        {isMobileMenuOpen ? <X size={24}/>:<Menu size={24}/>}
                    </button>
                </div>
            </div>
            {/*Mobile Menu */}
            {isMobileMenuOpen && (
            <div className="md:hidden glass animate-fade-in">
                <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
                {navLinks.map((link, index)=>(
                    <a href={link.href} key={index} className="text-muted-foreground hover:text-foreground rounded-full py-2 px-4 hover:bg-surface">
                        {link.label}
                    </a>
                ))}
                    <div className=" bg bg-primary py-2 px-3 rounded-full shadow-primary/25 shadow-lg">
                        <button>
                            Contact me
                        </button>
                    </div>
                </div>


            </div> )}

        </header>
    );
};
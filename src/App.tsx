import { Hero } from "@/sections/Hero"
import { Navbar } from "@/layout/NavBar"
import { Footer } from "@/layout/Footer"
import { About } from "@/sections/About"
import { Contact } from "@/sections/Contact"
import { Experience } from "@/sections/Experience"
import { Testimonials } from "@/sections/Testimonials"
import { Projects} from "@/sections/Projects"
function App() {

  return <div className='min-h-screen overflow-x-hidden'>
    <Navbar />
    <main>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  </div>
}
export default App;

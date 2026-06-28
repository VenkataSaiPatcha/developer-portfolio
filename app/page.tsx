import { Navbar } from '@/components/portfolio/navbar'
import { Particles } from '@/components/portfolio/particles'
import { Hero } from '@/components/portfolio/hero'
import { About } from '@/components/portfolio/about'
import { Experience } from '@/components/portfolio/experience'
import { Skills } from '@/components/portfolio/skills'
import { Services } from '@/components/portfolio/services'
import { Projects } from '@/components/portfolio/projects'
import { Certifications } from '@/components/portfolio/certifications'
import { Engage } from '@/components/portfolio/engage'
import { Contact } from '@/components/portfolio/contact'
import { Footer } from '@/components/portfolio/footer'

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Particles />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Services />
        <Projects />
        <Certifications />
        <Engage />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

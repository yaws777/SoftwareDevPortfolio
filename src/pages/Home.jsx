import useTitle from '../hooks/useTitle.js'
import Hero from '../components/Hero.jsx'
import TechStrip from '../components/TechStrip.jsx'
import Projects from '../components/Projects.jsx'
import Services from '../components/Services.jsx'
import Skills from '../components/Skills.jsx'
import Certificates from '../components/Certificates.jsx'
import About from '../components/About.jsx'

export default function Home() {
  useTitle()
  return (
    <>
      {/* On wide screens the hero and the yellow strip share the first screen under the header. */}
      <div className="flex flex-col lg:min-h-[calc(100svh-4rem-1px)]">
        <Hero />
        <TechStrip />
      </div>
      <Projects />
      <Services />
      <Skills />
      <Certificates />
      <About />
    </>
  )
}

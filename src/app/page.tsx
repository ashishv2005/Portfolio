import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Services from '@/components/Services'
import TechnologyTools from '@/components/TechnologyTools'
import StatsQuote from '@/components/StatsQuote'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'
import Navigation from '@/components/Navigation'

export default function Home() {
  return (
    <main className="min-h-screen bg-dark">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Services />
      <TechnologyTools />
      <StatsQuote />
      <Projects />
      <Contact />
    </main>
  )
}

import { useState } from 'react'
import Preloader from './components/Preloader'
import AmbientBackdrop from './components/AmbientBackdrop'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import About from './sections/About'
import Services from './sections/Services'
import Skills from './sections/Skills'
import Contact from './sections/Contact'

function App() {
  const [preloaderDone, setPreloaderDone] = useState(false)

  return (
    <div className="min-h-screen relative" style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <Preloader onComplete={() => setPreloaderDone(true)} />
      <AmbientBackdrop />
      <Navbar />
      <main className="relative z-10">
        <Hero ready={preloaderDone} />
        <Projects />
        <About />
        <Services />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App

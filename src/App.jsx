import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import WhyMe from './components/WhyMe'
import HowIWork from './components/HowIWork'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import HealthcareTech from './components/HealthcareTech'
import Certifications from './components/Certifications'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'

export default function App() {
  return (
    <div className="relative bg-[#F8FAFC] text-[#1E293B] overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyMe />
        <HowIWork />
        <Projects />
        <Experience />
        <Skills />
        <HealthcareTech />
        <Certifications />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </div>
  )
}

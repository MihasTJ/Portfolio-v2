'use client'

import CustomCursor from '@/components/CustomCursor'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Portfolio from '@/components/Portfolio'
import Services from '@/components/Services'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Dock from '@/components/Dock'

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <Services />
        <About />
        <Contact />
      </main>
      <footer className="bg-white border-t border-black/5 py-8 px-12 flex items-center justify-between flex-wrap gap-4">
        <p className="text-sm text-[#6B7280]">© 2025 Studio — Zbudowano z precyzją i pasją.</p>
        <div className="flex gap-6 text-sm text-[#6B7280]">
          <a href="#portfolio" className="hover:text-[#007AFF] transition-colors">Portfolio</a>
          <a href="#services" className="hover:text-[#007AFF] transition-colors">Usługi</a>
          <a href="#contact" className="hover:text-[#007AFF] transition-colors">Kontakt</a>
        </div>
      </footer>
      <Dock />
    </>
  )
}

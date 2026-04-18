'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed top-0 left-0 right-0 z-[100] h-16 flex items-center justify-between px-12 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.7)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : '1px solid transparent',
      }}
    >
      <div className="font-bold text-[0.95rem] tracking-[-0.01em] text-[#121212]">
        studio<span className="text-[#007AFF]">.</span>
      </div>

      <div className="flex items-center gap-8">
        {['#portfolio', '#services', '#about'].map((href, i) => (
          <a
            key={href}
            href={href}
            data-cursor="hover"
            className="text-[0.82rem] font-medium text-[#6B7280] hover:text-[#121212] transition-colors duration-200"
          >
            {['Portfolio', 'Usługi', 'O mnie'][i]}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        data-cursor="hover"
        className="text-[0.82rem] font-semibold bg-[#121212] text-white px-5 py-2 rounded-full transition-all duration-200 hover:bg-[#007AFF] hover:scale-105"
      >
        Porozmawiajmy
      </a>
    </motion.nav>
  )
}

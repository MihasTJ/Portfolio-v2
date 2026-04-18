'use client'

import { motion } from 'framer-motion'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay },
})

const stats = [
  { val: '100', unit: '/100', label: 'Widoczność w Google' },
  { val: 'Błyskawiczne', unit: '', label: 'Ładowanie strony' },
  { val: '20', unit: '+', label: 'Zadowolonych firm' },
  { val: '24h', unit: '', label: 'Czas na kontakt' },
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center pt-32 pb-24 px-8 overflow-hidden bg-white"
    >
      {/* Ambient blobs */}
      <div
        className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full pointer-events-none opacity-50"
        style={{ background: 'radial-gradient(circle, rgba(0,122,255,0.1), transparent 70%)', filter: 'blur(80px)' }}
      />
      <div
        className="absolute bottom-[-80px] left-[-80px] w-[400px] h-[400px] rounded-full pointer-events-none opacity-40"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.1), transparent 70%)', filter: 'blur(80px)' }}
      />

      {/* Badge */}
      <motion.div {...fadeUp(0.2)} className="flex items-center gap-2 bg-[#EBF4FF] text-[#007AFF] text-[11px] font-semibold tracking-[0.02em] px-4 py-2 rounded-full mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-[#007AFF]" />
        Dostępny do nowych projektów
      </motion.div>

      {/* Title */}
      <motion.h1
        {...fadeUp(0.4)}
        className="font-bold tracking-[-0.03em] leading-[1.05] max-w-[820px]"
        style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)' }}
      >
        Strony, które{' '}
        <span className="text-[#007AFF]">sprzedają</span> za Ciebie
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        {...fadeUp(0.6)}
        className="mt-6 text-[#6B7280] leading-[1.7] max-w-[520px] font-normal"
        style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)' }}
      >
        Przestań tracić ruch przez wolną i nieczytelną stronę. Buduję nowoczesne narzędzia sprzedaży, które wyprzedzają konkurencję w Google i wyglądają świetnie na każdym telefonie.      </motion.p>

      {/* CTA */}
      <motion.div {...fadeUp(0.75)} className="mt-10 flex gap-4 flex-wrap justify-center">
        <a
          href="#portfolio"
          data-cursor="hover"
          className="font-semibold text-[0.88rem] bg-[#007AFF] text-white px-8 py-3 rounded-full transition-all duration-200 hover:-translate-y-0.5"
          style={{ boxShadow: '0 4px 14px rgba(0,122,255,0.3)' }}
        >
          Zobacz realizacje
        </a>
        <a
          href="#contact"
          data-cursor="hover"
          className="font-semibold text-[0.88rem] bg-[#F5F7FA] text-[#121212] px-8 py-3 rounded-full transition-all duration-200 hover:bg-[#EEF1F6] hover:-translate-y-0.5"
        >
          Zacznij projekt →
        </a>
      </motion.div>

      {/* Stats */}
      <motion.div {...fadeUp(1.0)} className="mt-20 flex gap-10 flex-wrap justify-center">
        {stats.map((s, i) => (
          <div key={i} className="flex items-center gap-10">
            <div className="text-center">
              <div className="font-bold tracking-[-0.03em] text-[2rem]">
                <span className="text-[#007AFF]">{s.val}</span>
                <span className="text-[#121212] text-[1.2rem]">{s.unit}</span>
              </div>
              <div className="text-[11px] text-[#9CA3AF] mt-1">{s.label}</div>
            </div>
            {i < stats.length - 1 && <div className="w-px h-10 bg-black/8" />}
          </div>
        ))}
      </motion.div>
    </section>
  )
}

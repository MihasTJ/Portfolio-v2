'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Portfolio() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="portfolio" className="bg-white py-2">
      <div className="max-w-[1100px] mx-auto px-8 py-28" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="flex items-center gap-2 text-[#007AFF] text-[11px] font-semibold tracking-[0.08em] uppercase mb-3">
            ✦ Case Study
          </div>
            <h2 className="font-bold text-[clamp(1.8rem,4vw,3rem)] tracking-[-0.025em] leading-[1.15] mb-3">
              Wybrany sukces klienta
            </h2>
            <p className="text-[#6B7280] text-base leading-[1.7] max-w-[500px]">
              Od wizji do lidera sprzedaży. Zobacz, jak techniczna perfekcja przekłada się na realne wyniki biznesowe.
            </p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-12 rounded-[32px] overflow-hidden group transition-all duration-500 hover:-translate-y-1"
          style={{
            background: '#F5F7FA',
            boxShadow: '0 4px 16px rgba(0,0,0,0.07), 0 2px 6px rgba(0,0,0,0.04)',
          }}
          whileHover={{ boxShadow: '0 20px 60px rgba(0,0,0,0.1), 0 8px 20px rgba(0,0,0,0.06)' }}
          data-cursor="hover"
        >
          {/* Browser chrome */}
          <div className="h-11 bg-white border-b border-black/[0.05] flex items-center px-5 gap-2">
            {['#FF5F57', '#FFBD2E', '#28C840'].map((c) => (
              <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
            ))}
            <div className="flex-1 h-6 bg-[#F5F7FA] rounded-md mx-3 flex items-center px-3 text-[10px] text-[#9CA3AF]">
              🔒 youniqbiker.netlify.app
            </div>
          </div>

          {/* Site preview */}
          <div className="grid min-h-[240px]" style={{ gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5px', background: '#EEF1F6' }}>
            {[0, 1, 2].map((i) => (
              <div key={i} className="bg-white p-5 flex flex-col gap-3">
                <div
                  className="h-1.5 rounded-full"
                  style={{
                    width: '70%',
                    background: i === 0 ? 'linear-gradient(90deg, #007AFF, #6366f1)' : 'rgba(0,0,0,0.07)',
                    opacity: i === 0 ? 0.6 : 1,
                  }}
                />
                <div className="h-1.5 rounded-full w-5/6 bg-black/[0.07]" />
                <div className="h-1.5 rounded-full w-3/5 bg-black/[0.07]" />
                <div
                  className="rounded-xl mt-1"
                  style={{
                    height: i === 1 ? '100px' : '72px',
                    background: 'linear-gradient(135deg, rgba(0,122,255,0.07), rgba(99,102,241,0.05))',
                    border: '1px solid rgba(0,122,255,0.08)',
                  }}
                />
                {i === 1 && (
                  <div className="h-7 rounded-full w-24 bg-[#007AFF] opacity-70" />
                )}
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="bg-white px-8 py-6 flex items-end justify-between flex-wrap gap-6">
            <div>
              <h3 className="font-bold text-[1.5rem] tracking-[-0.02em] mb-1">
                YouniQ<span className="text-[#007AFF]">Biker</span>
              </h3>
              <p className="text-[0.85rem] text-[#6B7280] leading-[1.6] max-w-[400px]">
                Stworzyłem platformę, która nie tylko oddaje charakter marki, ale ładuje się w mniej niż sekundę. 
                Efekt? Perfekcyjna widoczność w Google i znaczący wzrost zaufania klientów.
              </p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              {[{ v: '100%', l: 'Płynność' }, { v: 'TOP', l: 'Google' }, { v: 'Elite', l: 'Design' }].map((s) => (
                <div
                  key={s.l}
                  className="flex flex-col items-center bg-[#F5F7FA] rounded-xl px-5 py-3 min-w-[72px]"
                >
                  <span className="font-bold text-[1.2rem] text-[#007AFF]">{s.v}</span>
                  <span className="text-[10px] text-[#9CA3AF] mt-0.5">{s.l}</span>
                </div>
              ))}
              <a
                href="https://youniqbiker.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="font-semibold text-[0.78rem] bg-[#007AFF] text-white px-5 py-2.5 rounded-full transition-all duration-200 hover:-translate-y-0.5"
                style={{ boxShadow: '0 4px 12px rgba(0,122,255,0.25)' }}
              >
                Odwiedź →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="py-2" style={{ background: '#F5F7FA' }}>
      <div className="max-w-[1100px] mx-auto px-8 py-28 text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-center gap-2 text-[#007AFF] text-[11px] font-semibold tracking-[0.08em] uppercase mb-3">
            ✦ Kontakt
          </div>
          <h2 className="font-bold text-[clamp(1.8rem,4vw,3rem)] tracking-[-0.025em] leading-[1.15] mb-3">
            Zbudujmy Twoją przewagę
          </h2>
          <p className="text-[#6B7280] text-base leading-[1.7] max-w-[440px] mx-auto">
            Twój projekt zasługuje na technologię, która pracuje na Twoje zyski. Porozmawiajmy o konkretach.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="max-w-[540px] mx-auto mt-12 bg-white rounded-[32px] p-12 text-left"
          style={{ boxShadow: '0 12px 40px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.04)' }}
        >
          <h3 className="font-bold text-[1.6rem] tracking-[-0.025em] mb-3">Zacznijmy razem</h3>
          <p className="text-[0.9rem] text-[#6B7280] leading-[1.7] mb-6">
            Opisz mi swój projekt — odpiszę w ciągu 24 godzin z planem działania i wyceną. Bez zobowiązań.
          </p>
          <a
            href="mailto:michal.janiol00@gmail.com"
            className="block font-bold text-[1.05rem] text-[#007AFF] tracking-[-0.01em] mb-8 hover:opacity-80 transition-opacity"
          >
            michal.janiol00@gmail.com
          </a>
          <div className="flex gap-3 flex-wrap">
            <a
              href="#portfolio"
              data-cursor="hover"
              className="font-semibold text-[0.88rem] bg-[#F5F7FA] text-[#121212] px-6 py-3 rounded-full transition-all duration-200 hover:bg-[#EEF1F6]"
            >
              Zobacz prace
            </a>
            <a
              href="mailto:hello@twojmail.dev"
              data-cursor="hover"
              className="font-semibold text-[0.88rem] bg-[#007AFF] text-white px-6 py-3 rounded-full transition-all duration-200 hover:-translate-y-0.5"
              style={{ boxShadow: '0 4px 12px rgba(0,122,255,0.3)' }}
            >
              Napisz wiadomość →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

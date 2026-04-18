'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const services = [
  {
    num: '01', icon: '⚡', label: 'Landing Pages',
    title: 'Strony docelowe zorientowane na cel', // Premium
    desc: 'Skuteczna prezentacja Twojej oferty, która eliminuje rozpraszacze i prowadzi klienta prosto do kontaktu. Idealne rozwiązanie dla kampanii reklamowych.',
    tags: ['Wysoka Konwersja', 'Design Premium', 'Szybkość'],
  },
  {
    num: '02', icon: '🛍️', label: 'eCommerce',
    title: 'Sklep, który nie zna limitów', // Growth
    desc: 'Skaluj swój biznes dzięki architekturze, która wytrzyma każdy skok ruchu i domknie każdą sprzedaż. Intuicyjna ścieżka zakupu zwiększająca Twoje zyski.',
    tags: ['Skalowalność', 'Bezpieczne płatności', 'Analityka'],
  },
  {
    num: '03', icon: '📈', label: 'SEO & Performance',
    title: 'Dominacja w wynikach wyszukiwania', // Growth
    desc: 'Wykorzystujemy błędy Twojej konkurencji, by wypchnąć Twoją ofertę na samą górę. Twoja strona stanie się fundamentem marketingu – zawsze szybka i widoczna.',
    tags: ['TOP 10 Google', 'Optymalizacja Core Web', 'Przewaga rynkowa'],
  },
]

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" className="py-2" style={{ background: '#F5F7FA' }}>
      <div className="max-w-[1100px] mx-auto px-8 py-28" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="text-[#007AFF] text-[11px] font-semibold tracking-[0.08em] uppercase mb-3">✦ Usługi</div>
          <h2 className="font-bold text-[clamp(1.8rem,4vw,3rem)] tracking-[-0.025em] leading-[1.15] mb-3">Co dostarczam</h2>
          <p className="text-[#6B7280] text-base leading-[1.7] max-w-[500px]">
            Każda usługa zaprojektowana jako inwestycja, nie koszt. Mierzalny zwrot w każdym projekcie.
          </p>
        </motion.div>

        <div className="grid gap-5 mt-14" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {services.map((svc, i) => (
            <motion.div
              key={svc.num}
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative overflow-hidden rounded-[24px] p-8 transition-all duration-400 group"
              style={{
                background: '#F5F7FA',
                boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
              }}
              whileHover={{
                background: '#FFFFFF',
                y: -6,
                boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
              }}
              data-cursor="hover"
            >
              {/* Subtle glow top-right on hover */}
              <div
                className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-full"
                style={{ background: 'radial-gradient(circle at top right, rgba(0,122,255,0.1), transparent 70%)' }}
              />

              <div
                className="w-12 h-12 flex items-center justify-center rounded-[14px] mb-6 text-xl"
                style={{ background: '#EBF4FF' }}
              >
                {svc.icon}
              </div>

              <div className="text-[10px] font-bold tracking-[0.08em] uppercase text-[#007AFF] mb-3">
                {svc.num} — {svc.label}
              </div>

              <h3 className="font-bold text-[1.15rem] tracking-[-0.02em] leading-[1.25] mb-3">
                {svc.title}
              </h3>

              <p className="text-[0.82rem] text-[#6B7280] leading-[1.7] mb-5">{svc.desc}</p>

              <div className="flex flex-wrap gap-1.5">
                {svc.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-semibold px-3 py-1 rounded-full border text-[#6B7280]"
                    style={{ background: 'white', borderColor: 'rgba(0,0,0,0.06)' }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

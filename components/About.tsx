'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'


// Treść Terminala (termLines)
const termLines = [
  { prompt: '$', cmd: 'inicjalizacja_audytu_jakosci.sh', type: 'cmd' },
  { prompt: '$', ok: '✓', cmd: 'Bezpieczeństwo danych...', result: 'Aktywne', type: 'ok' },
  { prompt: '$', ok: '✓', cmd: 'Optymalizacja mobilna...', result: '100/100', type: 'ok' },
  { prompt: '$', ok: '✓', cmd: 'Czas odpowiedzi serwera...', result: 'Błyskawiczny', type: 'ok' },
  { prompt: '$', ok: '✓', cmd: 'Indeksacja w wyszukiwarkach...', result: 'Gotowe', type: 'ok' },
  { prompt: '$', arrow: '→', cmd: 'Twoja marka jest gotowa do startu.', type: 'final' },
]

const metrics = [
  { val: '20+', label: 'Projektów rocznie', blue: true },
  { val: '98/100', label: 'Średni PageSpeed', blue: true },
  { val: '● Online', label: 'Dostępność teraz', green: true },
  { val: '7 dni', label: 'Średni czas dostarczenia', blue: false },
]

export default function About() {
  const ref = useRef(null)
  const termRef = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const termInView = useInView(termRef, { once: true, margin: '-80px' })
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    if (!termInView) return
    let i = 0
    const timer = setInterval(() => {
      i++
      setVisibleLines(i)
      if (i >= termLines.length) clearInterval(timer)
    }, 380)
    return () => clearInterval(timer)
  }, [termInView])

  return (
    <section id="about" className="bg-white py-2">
      <div className="max-w-[1100px] mx-auto px-8 py-28" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="text-[#007AFF] text-[11px] font-semibold tracking-[0.08em] uppercase mb-3">✦ O mnie</div>
          <h2 className="font-bold text-[clamp(1.8rem,4vw,3rem)] tracking-[-0.025em] leading-[1.15]">
            Jeden developer.<br />Pełen potencjał.
          </h2>
        </motion.div>

        <div className="grid gap-16 mt-14" style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'start' }}>
          {/* Text + metrics */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="space-y-5 text-[0.9rem] text-[#6B7280] leading-[1.85]">
              <p>
                <strong className="text-[#121212] font-semibold">Zyskujesz bezpośredni kontakt z ekspertem, nie z kontem handlowym.</strong>{' '}
                Twój projekt nie ginie w korporacyjnych procedurach – dostajesz moją pełną uwagę i rzemieślniczą precyzję wykonania.
              </p>
              <p>
                Używam technologii jako narzędzia do realizacji <strong className="text-[#121212] font-semibold">Twoich celów biznesowych</strong>. 
                Dostarczam rozwiązania, które normalnie wymagałyby całego zespołu — działając szybciej i z większą dbałością o detale.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-8">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-[18px] p-5"
                  style={{
                    background: '#F5F7FA',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                  }}
                >
                  <div
                    className="font-bold text-[1.5rem] tracking-[-0.03em]"
                    style={{ color: m.green ? '#16a34a' : m.blue ? '#007AFF' : '#121212' }}
                  >
                    {m.val}
                  </div>
                  <div className="text-[11px] text-[#9CA3AF] mt-1">{m.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Glassmorphism Terminal */}
          <motion.div
            ref={termRef}
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-[24px] overflow-hidden"
            style={{
              background: 'rgba(255,255,255,0.7)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.08), inset 0 0 0 1px rgba(255,255,255,0.9)',
              border: '1px solid rgba(0,0,0,0.06)',
            }}
          >
            {/* Terminal bar */}
            <div
              className="h-11 flex items-center px-4 gap-2 border-b border-black/[0.06]"
              style={{ background: 'rgba(245,247,250,0.9)' }}
            >
              {['#FF5F57', '#FFBD2E', '#28C840'].map((c) => (
                <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
              ))}
              <span className="mx-auto text-[11px] font-medium text-[#9CA3AF] tracking-[0.04em]">
                system_scan.sh
              </span>
            </div>

            {/* Terminal body */}
            <div className="p-6 space-y-2 min-h-[200px]" style={{ fontFamily: "'SF Mono', 'Fira Code', monospace", fontSize: '12px', lineHeight: 2 }}>
              {termLines.map((line, i) => (
                <motion.div
                  key={i}
                  className="flex gap-2"
                  initial={{ opacity: 0, x: -8 }}
                  animate={visibleLines > i ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <span style={{ color: '#9CA3AF' }}>{line.prompt}</span>
                  {line.ok && <span style={{ color: '#16a34a' }}>{line.ok}</span>}
                  {line.arrow && <span style={{ color: '#007AFF' }}>{line.arrow}</span>}
                  <span
                    style={{
                      color: line.type === 'final' ? '#007AFF' : '#374151',
                      fontWeight: line.type === 'final' ? 600 : 400,
                    }}
                  >
                    {line.cmd}
                  </span>
                  {line.result && (
                    <span style={{ color: '#007AFF', fontWeight: 600 }}>{line.result}</span>
                  )}
                  {line.type === 'final' && visibleLines >= termLines.length && (
                    <span
                      className="inline-block w-1.5 h-3.5 align-middle"
                      style={{ background: '#007AFF', animation: 'blink 0.9s step-end infinite' }}
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

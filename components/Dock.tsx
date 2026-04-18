'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const items = [
  { icon: '🏠', label: 'Home', href: '#hero' },
  { icon: '◈', label: 'Work', href: '#portfolio' },
  { icon: '⚡', label: 'Services', href: '#services' },
  { icon: '👤', label: 'About', href: '#about' },
  null, // divider
  { icon: '✉️', label: 'Contact', href: '#contact', accent: true },
]

function DockBtn({ item, mouseX }: { item: NonNullable<(typeof items)[number]>; mouseX: any }) {
  const ref = useRef<HTMLAnchorElement>(null)

  const scale = useSpring(
    useTransform(mouseX, (val: number) => {
      const el = ref.current
      if (!el) return 1
      const { left, width } = el.getBoundingClientRect()
      const center = left + width / 2
      const dist = Math.abs(val - center)
      return dist > 100 ? 1 : 1 + (1 - dist / 100) * 0.55
    }),
    { stiffness: 280, damping: 18 }
  )

  return (
    <motion.a
      ref={ref}
      href={item.href}
      style={{ scale }}
      className="flex flex-col items-center gap-1 cursor-none origin-bottom"
      data-cursor="hover"
    >
      <div
        className="w-10 h-10 rounded-[12px] flex items-center justify-center text-base transition-colors duration-200"
        style={{
          background: item.accent ? '#EBF4FF' : '#F5F7FA',
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
        }}
      >
        {item.icon}
      </div>
      <span className="text-[9px] tracking-[0.04em] uppercase text-[#9CA3AF]">{item.label}</span>
    </motion.a>
  )
}

export default function Dock() {
  const mouseX = useMotionValue(Infinity)

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100]"
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
    >
      <div
        className="flex items-end gap-2 px-5 py-3 rounded-[28px]"
        style={{
          background: 'rgba(255,255,255,0.88)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1), 0 2px 8px rgba(0,0,0,0.06), inset 0 0 0 1px rgba(255,255,255,0.9)',
        }}
      >
        {items.map((item, i) =>
          item === null ? (
            <div key={i} className="w-px h-8 mx-1 self-center" style={{ background: 'rgba(0,0,0,0.08)' }} />
          ) : (
            <DockBtn key={i} item={item} mouseX={mouseX} />
          )
        )}
      </div>
    </motion.div>
  )
}

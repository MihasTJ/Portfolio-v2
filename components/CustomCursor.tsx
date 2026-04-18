'use client'

import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)
  const pos = useRef({ x: -100, y: -100 })
  const ring = useRef({ x: -100, y: -100 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + 'px'
        dotRef.current.style.top = e.clientY + 'px'
      }
    }

    const raf = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.1
      ring.current.y += (pos.current.y - ring.current.y) * 0.1
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + 'px'
        ringRef.current.style.top = ring.current.y + 'px'
      }
      requestAnimationFrame(raf)
    }

    const onEnter = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      setHovering(!!t.closest('a, button, [data-cursor="hover"]'))
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onEnter)
    requestAnimationFrame(raf)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onEnter)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="fixed z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height] duration-200"
        style={{
          width: hovering ? 6 : 10,
          height: hovering ? 6 : 10,
          background: '#007AFF',
          mixBlendMode: 'multiply',
        }}
      />
      <div
        ref={ringRef}
        className="fixed z-[9998] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color] duration-300"
        style={{
          width: hovering ? 52 : 36,
          height: hovering ? 52 : 36,
          borderWidth: '1.5px',
          borderColor: hovering ? 'rgba(0,122,255,0.55)' : 'rgba(0,122,255,0.3)',
        }}
      />
    </>
  )
}

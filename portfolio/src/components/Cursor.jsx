import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches)

    const move = (e) => setPos({ x: e.clientX, y: e.clientY })
    const over = (e) => setHovering(!!e.target.closest('a, button, [data-cursor-hover]'))

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
    }
  }, [])

  if (isTouch) return null

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden rounded-full border border-accent/70 mix-blend-difference md:block"
      animate={{
        x: pos.x - (hovering ? 20 : 8),
        y: pos.y - (hovering ? 20 : 8),
        width: hovering ? 40 : 16,
        height: hovering ? 40 : 16,
        backgroundColor: hovering ? 'rgba(6,182,212,0.15)' : 'transparent',
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 30, mass: 0.4 }}
    />
  )
}

'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const DOT_SIZE = 6
const DOT_SIZE_HOVER = 10

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)

  // Single source of truth: raw mouse position
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Ring lags behind with spring physics
  const ringX = useSpring(mouseX, { stiffness: 180, damping: 22, mass: 0.5 })
  const ringY = useSpring(mouseY, { stiffness: 180, damping: 22, mass: 0.5 })

  const ringSize = isClicking ? 28 : isHovering ? 52 : 36

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      setIsHovering(!!t.closest('a, button, [role="button"], [data-magnetic]'))
    }

    const onDown = () => setIsClicking(true)
    const onUp = () => setIsClicking(false)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [mouseX, mouseY])

  return (
    <>
      {/* Dot — snaps instantly to mouse, centered via x/y offset */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <div
          className="rounded-full bg-white transition-all duration-150"
          style={{
            width: isHovering ? DOT_SIZE_HOVER : DOT_SIZE,
            height: isHovering ? DOT_SIZE_HOVER : DOT_SIZE,
          }}
        />
      </motion.div>

      {/* Ring — springs after the dot, centered via x/y offset */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          className="rounded-full border"
          animate={{
            width: ringSize,
            height: ringSize,
            borderColor: isHovering ? '#00f5ff' : 'rgba(255,255,255,0.35)',
            boxShadow: isHovering ? '0 0 18px rgba(0,245,255,0.45)' : 'none',
            opacity: isClicking ? 0.4 : 1,
          }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>
    </>
  )
}

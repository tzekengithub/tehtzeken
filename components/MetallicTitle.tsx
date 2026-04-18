'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const TEXT = 'TEH TZE KEN'
const FS   = 'clamp(3.5rem, 10vw, 8rem)'

export function MetallicTitle() {
  const h1Ref = useRef<HTMLHeadingElement>(null)

  // Spotlight position in element-local % (0–100), spring-smoothed
  const spotXMV = useMotionValue(50)
  const spotYMV = useMotionValue(50)
  const spotXSpring = useSpring(spotXMV, { stiffness: 100, damping: 22, mass: 0.6 })
  const spotYSpring = useSpring(spotYMV, { stiffness: 100, damping: 22, mass: 0.6 })

  // Rendered spotlight coords (subscribed from springs)
  const [sx, setSx] = useState(50)
  const [sy, setSy] = useState(50)

  // Tilt rotation (viewport-normalised)
  const mxMV = useMotionValue(0)
  const myMV = useMotionValue(0)
  const rotY = useSpring(useTransform(mxMV, [-0.5, 0.5], [-5, 5]), { stiffness: 40, damping: 25, mass: 1.4 })
  const rotX = useSpring(useTransform(myMV, [-0.5, 0.5], [3, -3]), { stiffness: 40, damping: 25, mass: 1.4 })

  useEffect(() => {
    // Subscribe spring values → state so gradient string re-renders
    const unX = spotXSpring.on('change', v => setSx(v))
    const unY = spotYSpring.on('change', v => setSy(v))
    return () => { unX(); unY() }
  }, [spotXSpring, spotYSpring])

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      // Tilt: viewport normalised
      const nx = e.clientX / window.innerWidth  - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      mxMV.set(nx)
      myMV.set(ny)

      // Spotlight: local to the h1 bounding box
      if (h1Ref.current) {
        const r = h1Ref.current.getBoundingClientRect()
        const lx = ((e.clientX - r.left) / r.width)  * 100
        const ly = ((e.clientY - r.top)  / r.height) * 100
        // Allow slight overshoot so the spot glides in from off-edge
        spotXMV.set(Math.max(-20, Math.min(120, lx)))
        spotYMV.set(Math.max(-20, Math.min(120, ly)))
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [mxMV, myMV, spotXMV, spotYMV])

  // ── Base steel: fixed brushed-metal gradient (no mouse dependency) ──
  const steelBase = `linear-gradient(
    108deg,
    #0c0c0c 0%, #252525 12%,
    #484848 28%, #6a6a6a 40%,
    #555555 52%, #363636 64%,
    #282828 78%, #111111 100%
  )`

  // ── Spotlight: tight radial at cursor, bright centre → transparent ──
  const spotlight = `radial-gradient(
    ellipse 55% 160% at ${sx}% ${sy}%,
    #ffffff 0%,
    #e8e8e8 8%,
    #b0b0b0 20%,
    #707070 38%,
    transparent 62%
  )`

  // Layered: spotlight on top, steel base underneath
  const bgImage = `${spotlight}, ${steelBase}`

  // Extrusion direction: shadow away from spotlight
  const sdx = ((50 - sx) / 50) * 1.8
  const sdy = ((50 - sy) / 50) * 1.4

  // Glow intensity: max when spotlight is roughly on the text
  const inBounds = sx >= 0 && sx <= 100 && sy >= 0 && sy <= 100
  const glowA = inBounds ? 0.14 : 0.04

  const dropFilter = [
    `drop-shadow(${((sx - 50) * 0.05).toFixed(1)}px ${((sy - 50) * 0.04).toFixed(1)}px 0px rgba(0,0,0,1))`,
    `drop-shadow(${((sx - 50) * 0.10).toFixed(1)}px ${((sy - 50) * 0.07).toFixed(1)}px 5px rgba(0,0,0,0.7))`,
    `drop-shadow(0px 0px 24px rgba(255,255,255,${glowA.toFixed(2)}))`,
    `drop-shadow(0px 0px 44px rgba(0,245,255,${(inBounds ? 0.07 : 0.02).toFixed(2)}))`,
  ].join(' ')

  return (
    <div style={{ perspective: '900px' }}>
      <motion.div
        style={{ rotateX: rotX, rotateY: rotY }}
        className="relative inline-block"
      >
        {/* Extrusion depth — plain color, always glyph-masked, no clip tricks */}
        {Array.from({ length: 5 }, (_, i) => {
          const lum = 8 + i * 6
          return (
            <div
              key={i}
              aria-hidden
              className="absolute top-0 left-0 font-grotesk font-black leading-none select-none pointer-events-none whitespace-nowrap"
              style={{
                fontSize: FS,
                color: `rgb(${lum},${lum},${lum})`,
                transform: `translate(${(5 - i) * sdx}px, ${(5 - i) * sdy}px)`,
              }}
            >
              {TEXT}
            </div>
          )
        })}

        {/* filter on wrapper — never on the background-clip element */}
        <div style={{ filter: dropFilter }}>
          <h1
            ref={h1Ref}
            className="relative font-grotesk font-black leading-none select-none whitespace-nowrap"
            style={{
              fontSize: FS,
              backgroundImage: bgImage,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: 'transparent',
            }}
          >
            {TEXT}
          </h1>
        </div>
      </motion.div>
    </div>
  )
}

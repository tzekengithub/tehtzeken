'use client'

import { useEffect, useRef } from 'react'

interface Particle3D {
  // Original spherical position (fixed, rotated each frame)
  ox: number
  oy: number
  oz: number
  // Slow autonomous drift
  vx: number
  vy: number
  vz: number
  baseSize: number
}

// Lerp helper
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

// Clamp helper
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))

export function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    const COUNT = 130
    const DEPTH = 600       // total z range: -300 to +300
    const FOV = 380         // perspective strength
    const CONNECT_DIST = 140
    const ROT_AMPLITUDE = 0.28 // max rotation radians (~16°)

    // Rotation state
    let rotX = 0, rotY = 0         // current rotation
    let targetRotX = 0, targetRotY = 0
    let autoRotY = 0               // slow idle auto-rotation

    // Mouse tracking (normalized -0.5 to 0.5)
    let mouseNX = 0, mouseNY = 0
    let mouseActive = false
    let mouseIdleTimer: ReturnType<typeof setTimeout>

    // Projected positions (recomputed each frame)
    const projected: { sx: number; sy: number; depth: number; visible: boolean }[] =
      Array.from({ length: COUNT }, () => ({ sx: 0, sy: 0, depth: 0, visible: false }))

    // Init particles in a randomised sphere
    const particles: Particle3D[] = Array.from({ length: COUNT }, () => {
      // Distribute points roughly in a sphere via rejection sampling
      let px, py, pz
      do {
        px = (Math.random() - 0.5) * 2
        py = (Math.random() - 0.5) * 2
        pz = (Math.random() - 0.5) * 2
      } while (px * px + py * py + pz * pz > 1)

      return {
        ox: px * 300,
        oy: py * 300,
        oz: pz * DEPTH * 0.5,
        vx: (Math.random() - 0.5) * 0.06,
        vy: (Math.random() - 0.5) * 0.06,
        vz: (Math.random() - 0.5) * 0.06,
        baseSize: Math.random() * 1.2 + 0.5,
      }
    })

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const project = (p: Particle3D, cx: number, cy: number) => {
      // Rotate around X axis
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX)
      const y1 = p.oy * cosX - p.oz * sinX
      const z1 = p.oy * sinX + p.oz * cosX

      // Rotate around Y axis
      const cosY = Math.cos(rotY + autoRotY), sinY = Math.sin(rotY + autoRotY)
      const x2 = p.ox * cosY + z1 * sinY
      const z2 = -p.ox * sinY + z1 * cosY

      if (z2 <= -FOV + 10) return { sx: 0, sy: 0, depth: 0, visible: false }

      const scale = FOV / (FOV + z2)
      const sx = x2 * scale + cx
      const sy = y1 * scale + cy
      // depth: 0 = far, 1 = near
      const depth = clamp((z2 + DEPTH * 0.5) / DEPTH, 0, 1)

      return { sx, sy, depth, visible: true }
    }

    const draw = () => {
      const cx = canvas.width / 2
      const cy = canvas.height / 2

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Smoothly lerp rotation toward target
      const lerpSpeed = 0.045
      rotX = lerp(rotX, targetRotX, lerpSpeed)
      rotY = lerp(rotY, targetRotY, lerpSpeed)

      // Slow auto-rotation when mouse idle
      if (!mouseActive) autoRotY += 0.0006

      // Update particle positions (slow drift) and project
      for (let i = 0; i < COUNT; i++) {
        const p = particles[i]
        p.ox += p.vx
        p.oy += p.vy
        p.oz += p.vz

        // Wrap within sphere bounds
        if (Math.abs(p.ox) > 320) p.vx *= -1
        if (Math.abs(p.oy) > 320) p.vy *= -1
        if (Math.abs(p.oz) > DEPTH * 0.52) p.vz *= -1

        const proj = project(p, cx, cy)
        projected[i] = proj
      }

      // Draw connections first (below particles)
      for (let i = 0; i < COUNT; i++) {
        const a = projected[i]
        if (!a.visible || a.depth < 0.1) continue

        for (let j = i + 1; j < COUNT; j++) {
          const b = projected[j]
          if (!b.visible || b.depth < 0.1) continue

          const dx = a.sx - b.sx
          const dy = a.sy - b.sy
          const d2d = Math.sqrt(dx * dx + dy * dy)

          if (d2d < CONNECT_DIST) {
            const proximity = 1 - d2d / CONNECT_DIST
            const avgDepth = (a.depth + b.depth) * 0.5
            const alpha = proximity * avgDepth * 0.18

            // Color blend: near = cyan, far = coral tint
            const r = Math.round(lerp(255, 0, avgDepth))
            const g = Math.round(lerp(77, 245, avgDepth))
            const b2 = Math.round(lerp(109, 255, avgDepth))

            ctx.beginPath()
            ctx.moveTo(a.sx, a.sy)
            ctx.lineTo(b.sx, b.sy)
            ctx.strokeStyle = `rgba(${r},${g},${b2},${alpha})`
            ctx.lineWidth = proximity * avgDepth * 0.8
            ctx.stroke()
          }
        }
      }

      // Draw particles on top
      for (let i = 0; i < COUNT; i++) {
        const proj = projected[i]
        if (!proj.visible) continue

        const p = particles[i]
        const { sx, sy, depth } = proj

        const size = p.baseSize * (0.4 + depth * 2.2)
        const opacity = 0.08 + depth * 0.75

        // Color: near = electric cyan, far = muted coral
        const r = Math.round(lerp(255, 0, depth))
        const g = Math.round(lerp(77, 245, depth))
        const b = Math.round(lerp(109, 255, depth))

        // Glow halo for near particles
        if (depth > 0.7) {
          const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, size * 4)
          grad.addColorStop(0, `rgba(0,245,255,${opacity * 0.4})`)
          grad.addColorStop(1, `rgba(0,245,255,0)`)
          ctx.beginPath()
          ctx.arc(sx, sy, size * 4, 0, Math.PI * 2)
          ctx.fillStyle = grad
          ctx.fill()
        }

        // Core dot
        ctx.beginPath()
        ctx.arc(sx, sy, size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${r},${g},${b},${opacity})`
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }

    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5)   // -0.5 to 0.5
      const ny = (e.clientY / window.innerHeight - 0.5)

      mouseNX = nx
      mouseNY = ny
      mouseActive = true

      targetRotY = nx * ROT_AMPLITUDE * 2
      targetRotX = -ny * ROT_AMPLITUDE

      clearTimeout(mouseIdleTimer)
      mouseIdleTimer = setTimeout(() => {
        mouseActive = false
        targetRotX = 0
        targetRotY = 0
      }, 3000)
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove)
    resize()
    draw()

    return () => {
      cancelAnimationFrame(animId)
      clearTimeout(mouseIdleTimer)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.85 }}
    />
  )
}

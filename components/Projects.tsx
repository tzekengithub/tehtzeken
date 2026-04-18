'use client'

import { useRef, useState, MouseEvent } from 'react'
import { motion, useInView } from 'framer-motion'
import { Badge } from '@/components/ui/badge'

interface Project {
  title: string
  tagline: string
  description: string
  stack: string[]
  accent: string
  href?: string
  status: 'live' | 'shipped' | 'building'
  emoji: string
  metrics?: string
}

const projects: Project[] = [
  {
    title: 'KenTeach',
    tagline: 'SPM Physics. Gamified.',
    description:
      'Built from frustration with boring exam prep. KenTeach gamifies SPM Physics revision with progress tracking, instant feedback, and a community-first approach. 700+ students trust it on Telegram. This isn\'t a side project — it\'s a product.',
    stack: ['Next.js', 'Neon PostgreSQL', 'Drizzle ORM', 'Clerk', 'Tailwind CSS', 'Vercel'],
    accent: '#00f5ff',
    href: 'https://kenteach.com',
    status: 'live',
    emoji: '⚡',
    metrics: '700+ students · Active community',
  },
  {
    title: 'Excellent Travel System',
    tagline: 'From manual chaos to one dashboard.',
    description:
      'Family travel business was running on WhatsApp messages and paper. I built a full internal system: booking management, schedule tracking, automated invoice generation, and client records. Saved 5+ hours per week, eliminated billing errors.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Tailwind CSS', 'PDF Generation'],
    accent: '#ff4d6d',
    status: 'shipped',
    emoji: '✈️',
    metrics: '5+ hrs/week saved · Zero billing errors',
  },
  {
    title: 'Olo Studio AI Configurator',
    tagline: 'Build-A-Bear. But AI.',
    description:
      'Scoping an AI-powered doll configurator for Olo Studio. Customers select features (face, outfit, accessories), the system generates a custom doll image in real-time via OpenRouter, then they can purchase the custom creation. High-conversion, high-magic product experience.',
    stack: ['Next.js', 'OpenRouter', 'Cloudflare R2', 'Anthropic API', 'Tailwind CSS'],
    accent: '#a78bfa',
    status: 'building',
    emoji: '🤖',
    metrics: 'In scoping — Q2 2026',
  },
]

const statusConfig = {
  live: { label: '● LIVE', color: '#22c55e' },
  shipped: { label: '✓ SHIPPED', color: '#00f5ff' },
  building: { label: '◎ BUILDING', color: '#a78bfa' },
}

function ProjectCard({ project, index, isInView }: { project: Project; index: number; isInView: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 })

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const rotX = ((y - cy) / cy) * -8
    const rotY = ((x - cx) / cx) * 8

    setRotation({ x: rotX, y: rotY })
    setGlowPos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 })
  }

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 })
    setGlowPos({ x: 50, y: 50 })
  }

  const s = statusConfig[project.status]

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        transition: 'transform 0.15s ease',
        transformStyle: 'preserve-3d',
      }}
      className="relative group h-full"
    >
      {/* Gradient border */}
      <div
        className="absolute -inset-px rounded-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, ${project.accent}60, transparent 50%, ${project.accent}20)`,
        }}
      />

      <div className="relative bg-[#0f0f0f] rounded-2xl p-6 lg:p-8 h-full flex flex-col border border-[#1e1e1e]">
        {/* Spotlight glow on hover */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${project.accent}10 0%, transparent 60%)`,
          }}
        />

        {/* Header */}
        <div className="flex items-start justify-between mb-6 relative z-10">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
              style={{ backgroundColor: `${project.accent}15`, border: `1px solid ${project.accent}30` }}
            >
              {project.emoji}
            </div>
            <div>
              <h3 className="font-grotesk font-black text-xl text-white">{project.title}</h3>
              <p className="font-mono text-xs mt-0.5" style={{ color: project.accent }}>
                {project.tagline}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span
              className="font-mono text-xs font-bold shrink-0"
              style={{ color: s.color }}
            >
              {s.label}
            </span>
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-white/30 hover:text-[#00f5ff] transition-colors flex items-center gap-1"
              >
                ↗ kenteach.com
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-white/50 font-grotesk text-sm leading-relaxed mb-6 flex-1 relative z-10">
          {project.description}
        </p>

        {/* Metrics */}
        {project.metrics && (
          <div
            className="font-mono text-xs px-3 py-2 rounded-lg mb-4 relative z-10"
            style={{
              backgroundColor: `${project.accent}08`,
              border: `1px solid ${project.accent}20`,
              color: `${project.accent}`,
            }}
          >
            {project.metrics}
          </div>
        )}

        {/* Stack */}
        <div className="flex flex-wrap gap-2 relative z-10">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-2 py-1 rounded bg-[#1a1a1a] text-white/40 border border-[#2a2a2a]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="projects" className="relative py-32 px-6" ref={ref}>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00f5ff]/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <p className="font-mono text-xs text-[#00f5ff] uppercase tracking-widest mb-4">
            // shipped.and.proven
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="font-grotesk font-black text-4xl lg:text-6xl leading-tight text-white">
              Real products.{' '}
              <span className="text-[#ff4d6d]">Real users.</span>
            </h2>
            <p className="text-white/40 font-grotesk max-w-sm text-sm leading-relaxed">
              Not mockups. Not demos. Products people actually use.
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} isInView={isInView} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center font-mono text-xs text-white/20 mt-12"
        >
          More projects available on request — some are under NDA.
        </motion.p>
      </div>
    </section>
  )
}

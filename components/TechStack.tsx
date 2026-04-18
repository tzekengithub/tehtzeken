'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stack = [
  { name: 'Next.js', emoji: '▲', color: '#ffffff', desc: 'React framework' },
  { name: 'TypeScript', emoji: '𝙏𝙎', color: '#3178c6', desc: 'Type safety' },
  { name: 'Tailwind CSS', emoji: '🌬', color: '#38bdf8', desc: 'Styling' },
  { name: 'PostgreSQL', emoji: '🐘', color: '#336791', desc: 'Database' },
  { name: 'Neon', emoji: '⚡', color: '#00e5a0', desc: 'Serverless DB' },
  { name: 'Drizzle ORM', emoji: '💧', color: '#c5f74f', desc: 'ORM' },
  { name: 'Clerk', emoji: '🔐', color: '#6c47ff', desc: 'Auth' },
  { name: 'Cloudflare R2', emoji: '☁️', color: '#f48120', desc: 'Storage' },
  { name: 'OpenRouter', emoji: '🔀', color: '#ff6b35', desc: 'AI routing' },
  { name: 'Claude API', emoji: '🤖', color: '#cc785c', desc: 'AI backbone' },
  { name: 'n8n', emoji: '⚙️', color: '#ea4b71', desc: 'Automation' },
  { name: 'Vercel', emoji: '▲', color: '#ffffff', desc: 'Deployment' },
  { name: 'Brevo', emoji: '📧', color: '#0092ff', desc: 'Email/SMS' },
  { name: 'Framer Motion', emoji: '✦', color: '#ff0055', desc: 'Animations' },
]

export function TechStack() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="stack" className="relative py-32 px-6" ref={ref}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#ff4d6d]/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="font-mono text-xs text-[#00f5ff] uppercase tracking-widest mb-4">
            // the.arsenal
          </p>
          <h2 className="font-grotesk font-black text-4xl lg:text-6xl leading-tight text-white">
            Production-grade.{' '}
            <span className="text-[#00f5ff]">Every time.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {stack.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.08, y: -4 }}
              className="group relative"
            >
              <div
                className="p-4 rounded-xl border border-[#1e1e1e] bg-[#0f0f0f] flex flex-col items-center gap-2 transition-all duration-300 hover:border-opacity-50"
                style={{
                  '--accent': tech.color,
                } as React.CSSProperties}
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 50% 50%, ${tech.color}15 0%, transparent 70%)` }}
                />
                <div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none -z-10"
                  style={{ boxShadow: `0 0 20px ${tech.color}25` }}
                />

                <span className="text-2xl">{tech.emoji}</span>
                <div className="text-center">
                  <p
                    className="font-mono text-xs font-bold leading-tight"
                    style={{ color: tech.color }}
                  >
                    {tech.name}
                  </p>
                  <p className="font-mono text-[10px] text-white/25 mt-0.5">{tech.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-12 p-6 rounded-2xl border border-[#1e1e1e] bg-[#0d0d0d] grid-bg"
        >
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-between">
            <div>
              <p className="font-mono text-xs text-[#00f5ff] uppercase tracking-widest mb-1">
                // not just a tool user
              </p>
              <p className="font-grotesk text-white/60 text-sm">
                I understand what happens under the hood. I pick the right tool for the job, not the
                trendiest one.
              </p>
            </div>
            <div className="font-mono text-xs text-white/20 shrink-0 text-right">
              <div>TypeScript: strict ✓</div>
              <div>Tests: written ✓</div>
              <div>Prod experience: yes ✓</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

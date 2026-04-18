'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Badge } from '@/components/ui/badge'

const achievements = [
  { icon: '🏆', text: '1st Runner-Up, Coolest Projects MY 2024' },
  { icon: '🎓', text: '9As 1B+ — SMJK Phor Tay SPM' },
  { icon: '📡', text: '700+ Telegram community, KenTeach' },
  { icon: '🇲🇾', text: 'George Town, Penang born & based' },
  { icon: '🌐', text: 'English · Bahasa Malaysia · Mandarin' },
  { icon: '💻', text: 'CS Diploma, TARUMT (ongoing)' },
]

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden" ref={ref}>
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#00f5ff]/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Photo placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              {/* Glow rings */}
              <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-[#00f5ff]/10 via-transparent to-[#ff4d6d]/10 blur-2xl" />
              <div
                className="relative rounded-2xl overflow-hidden border border-[#00f5ff]/20 box-glow-cyan"
                style={{ aspectRatio: '4/5' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#0d1a1a] via-[#0d0d0d] to-[#1a0d11] flex flex-col items-center justify-center gap-4">
                  {/* Avatar placeholder */}
                  <div className="w-24 h-24 rounded-full border-2 border-[#00f5ff]/40 bg-[#00f5ff]/5 flex items-center justify-center">
                    <span className="text-4xl">👨‍💻</span>
                  </div>
                  <div className="text-center">
                    <p className="font-grotesk font-bold text-white text-xl">Teh Tze Ken</p>
                    <p className="font-mono text-sm text-[#00f5ff]/70 mt-1">@tzeken</p>
                  </div>
                  <p className="font-mono text-xs text-white/30 px-8 text-center">
                    [replace with your photo]
                  </p>

                  {/* Decorative grid overlay */}
                  <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

                  {/* Scan line */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00f5ff]/50 to-transparent animate-scan-line" />
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 px-3 py-1.5 bg-[#111] border border-[#00f5ff]/30 rounded-full font-mono text-xs text-[#00f5ff] animate-float">
                Available for projects ●
              </div>
              <div className="absolute -bottom-4 -left-4 px-3 py-1.5 bg-[#111] border border-[#ff4d6d]/30 rounded-full font-mono text-xs text-[#ff4d6d] animate-float" style={{ animationDelay: '1s' }}>
                🇲🇾 Penang, Malaysia
              </div>
            </div>
          </motion.div>

          {/* Right: Copy */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-xs text-[#00f5ff] uppercase tracking-widest mb-4">
              // about.me
            </p>

            <h2 className="font-grotesk font-black text-4xl lg:text-5xl leading-tight text-white mb-6">
              The 17-year-old who builds what agencies
              <span className="text-[#00f5ff]"> charge RM30k for.</span>
            </h2>

            <div className="space-y-4 text-white/60 font-grotesk text-base leading-relaxed mb-8">
              <p>
                Most teenagers play games. I ship products. I started coding at 15, and by 16 I
                had already launched <strong className="text-white">KenTeach</strong> — a gamified
                Physics exam prep platform now trusted by 700+ Malaysian students on Telegram.
              </p>
              <p>
                I'm not a freelancer who pushes templates. I build{' '}
                <strong className="text-white">real full-stack applications</strong> — custom auth,
                real databases, payment flows, AI integrations. Things that work in production and
                grow with your business.
              </p>
              <p>
                I speak English, Bahasa Malaysia, and Mandarin — which means I understand your
                Penang customer before I've even met them. That's not a soft skill. That's a
                competitive advantage I pass to you.
              </p>
            </div>

            {/* Achievement grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {achievements.map((a, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                  className="flex items-center gap-3 px-4 py-3 bg-[#111] border border-[#222] rounded-lg hover:border-[#00f5ff]/30 transition-colors"
                >
                  <span className="text-lg shrink-0">{a.icon}</span>
                  <span className="font-mono text-xs text-white/60">{a.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

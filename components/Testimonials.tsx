'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section id="testimonials" className="relative py-32 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="font-mono text-xs text-[#00f5ff] uppercase tracking-widest mb-4">
            // social.proof
          </p>
          <h2 className="font-grotesk font-black text-4xl lg:text-6xl leading-tight text-white">
            What clients say.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="border border-dashed border-[#222] rounded-2xl p-16 flex flex-col items-center justify-center gap-6 text-center overflow-hidden">
            {/* Animated dots at corners */}
            <div className="absolute top-4 left-4 w-2 h-2 rounded-full bg-[#00f5ff]/30 animate-pulse" />
            <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#ff4d6d]/30 animate-pulse" style={{ animationDelay: '0.5s' }} />
            <div className="absolute bottom-4 left-4 w-2 h-2 rounded-full bg-[#ff4d6d]/30 animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-[#00f5ff]/30 animate-pulse" style={{ animationDelay: '1.5s' }} />

            <div className="text-6xl opacity-30">❝</div>

            <div>
              <p className="font-grotesk text-xl text-white/40 max-w-2xl leading-relaxed mb-2">
                Testimonials incoming — currently delivering for early clients.
              </p>
              <p className="font-mono text-sm text-[#00f5ff]/50">
                Check back soon. Or better yet — be the first review.
              </p>
            </div>

            <div className="flex gap-4 mt-4">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="w-48 h-28 rounded-xl border border-[#1e1e1e] bg-[#0d0d0d] flex flex-col items-center justify-center gap-3 opacity-30"
                >
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <span key={s} className="text-yellow-400 text-xs">★</span>
                    ))}
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-2 w-24 bg-[#333] rounded-full" />
                    <div className="h-2 w-16 bg-[#222] rounded-full mx-auto" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#222]" />
                    <div className="h-2 w-14 bg-[#2a2a2a] rounded-full" />
                  </div>
                </div>
              ))}
            </div>

            <p className="font-mono text-xs text-white/20">
              Penang SME owners: your review goes here. Let's work. →
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

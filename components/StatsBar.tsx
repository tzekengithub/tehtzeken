'use client'

import { motion } from 'framer-motion'

const stats = [
  { value: '700+', label: 'Community Members', accent: '#00f5ff' },
  { value: '5+', label: 'Projects Shipped', accent: '#ff4d6d' },
  { value: '17', label: 'Years Old', accent: '#00f5ff' },
  { value: '1st Runner-Up', label: 'Coolest Projects MY 2024', accent: '#ffd700' },
  { value: '3', label: 'Languages Spoken', accent: '#ff4d6d' },
  { value: '9As', label: 'SPM Results', accent: '#00f5ff' },
  { value: '∞', label: 'Cups of Coffee', accent: '#ff4d6d' },
]

const items = [...stats, ...stats]

export function StatsBar() {
  return (
    <div className="relative border-y border-[#222] bg-[#0d0d0d] overflow-hidden py-5 marquee-wrapper">
      <motion.div
        className="flex gap-0 w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
      >
        {items.map((stat, i) => (
          <div
            key={i}
            className="flex items-center gap-6 px-10 shrink-0"
          >
            <div className="flex items-center gap-3">
              <span
                className="font-mono font-bold text-xl tracking-tight"
                style={{ color: stat.accent }}
              >
                {stat.value}
              </span>
              <span className="font-grotesk text-sm text-white/40 uppercase tracking-widest">
                {stat.label}
              </span>
            </div>
            <div className="w-1 h-1 rounded-full bg-[#333]" />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

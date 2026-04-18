'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const services = [
  {
    number: '01',
    title: 'AI-Generated Websites',
    tagline: 'From invisible to undeniable.',
    description:
      'Your competitors are still using a RM500 template from 2018. I build fast, beautiful, conversion-optimised sites that make your business look like a million ringgit — because that\'s how much the right website is worth.',
    bullets: ['Custom design, no templates', 'Mobile-first & blazing fast', 'SEO-ready from day one', 'Live in 5–10 business days'],
    accent: '#00f5ff',
    ideal: 'Cafés, F&B, salons, studios, SMEs',
  },
  {
    number: '02',
    title: 'Custom Web Apps',
    tagline: 'Automate the work that drains your day.',
    description:
      'Booking systems. Invoice generators. Staff dashboards. Operations tools. If your team is doing something manually that a computer should handle, I build the system that frees them up.',
    bullets: ['Full-stack (Next.js + PostgreSQL)', 'Auth, roles, permissions', 'PDF exports, email notifications', 'Scalable from day one'],
    accent: '#ff4d6d',
    ideal: 'Travel agencies, clinics, service businesses',
  },
  {
    number: '03',
    title: 'AI Configurators',
    tagline: 'Let your customers co-create. Watch conversions soar.',
    description:
      'Interactive product builders powered by AI image generation. Your customer designs it, the AI renders it, they fall in love with it before checkout. Think Build-A-Bear, but for your brand and your products.',
    bullets: ['Real-time AI image generation', 'OpenRouter / Stable Diffusion', 'Embed into any site', 'Captures leads automatically'],
    accent: '#00f5ff',
    ideal: 'Custom merch, dollmakers, gift shops, apparel',
  },
  {
    number: '04',
    title: 'WhatsApp AI Chatbots',
    tagline: 'A salesperson who never sleeps.',
    description:
      'Automated WhatsApp workflows built with n8n + Claude API. Answers FAQs, qualifies leads, takes orders, sends reminders — 24/7, without a single salary. Your best employee is an AI one.',
    bullets: ['n8n automation flows', 'Claude API for smart replies', 'Integrated with Brevo or Google Sheets', 'Handles Malay, English & Mandarin'],
    accent: '#ff4d6d',
    ideal: 'F&B, service businesses, e-commerce',
  },
  {
    number: '05',
    title: 'EdTech Platforms',
    tagline: 'Turn knowledge into a product that scales.',
    description:
      'If you teach, coach, or train — your content deserves a platform built to engage, retain and grow. I build gamified learning systems like KenTeach that keep students coming back because they actually want to.',
    bullets: ['Gamified progress tracking', 'Multi-format content support', 'Community + Telegram integration', 'Built on proven EdTech stack'],
    accent: '#00f5ff',
    ideal: 'Tutors, coaches, academies, institutions',
  },
]

export function Services() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="services" className="relative py-32 px-6 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ff4d6d]/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <p className="font-mono text-xs text-[#00f5ff] uppercase tracking-widest mb-4">
            // what.i.build
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="font-grotesk font-black text-4xl lg:text-6xl leading-tight text-white max-w-2xl">
              Not services.{' '}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #00f5ff, #ff4d6d)' }}>
                Results.
              </span>
            </h2>
            <p className="text-white/40 font-grotesk max-w-sm text-base leading-relaxed">
              Every solution I build is designed around one question: what does this do for your
              bottom line?
            </p>
          </div>
        </motion.div>

        {/* Service cards */}
        <div className="grid gap-4">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="gradient-border group"
            >
              <div className="p-6 lg:p-8">
                <div className="grid lg:grid-cols-[auto_1fr_auto] gap-6 lg:gap-10 items-start">
                  {/* Number */}
                  <div className="hidden lg:block">
                    <span
                      className="font-mono text-5xl font-bold opacity-20 group-hover:opacity-60 transition-all duration-500"
                      style={{ color: service.accent }}
                    >
                      {service.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="lg:hidden font-mono text-xs font-bold opacity-40" style={{ color: service.accent }}>
                        {service.number}
                      </span>
                      <h3 className="font-grotesk font-bold text-xl lg:text-2xl text-white group-hover:text-[#00f5ff] transition-colors duration-300">
                        {service.title}
                      </h3>
                    </div>
                    <p
                      className="font-mono text-sm mb-4 font-semibold"
                      style={{ color: service.accent }}
                    >
                      {service.tagline}
                    </p>
                    <p className="text-white/50 font-grotesk text-sm leading-relaxed max-w-2xl">
                      {service.description}
                    </p>
                  </div>

                  {/* Bullets + ideal */}
                  <div className="min-w-[200px]">
                    <ul className="space-y-2 mb-4">
                      {service.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-2 font-mono text-xs text-white/40">
                          <span style={{ color: service.accent }} className="mt-0.5 shrink-0">▸</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div
                      className="px-3 py-1.5 rounded text-xs font-mono border"
                      style={{
                        borderColor: `${service.accent}30`,
                        color: `${service.accent}80`,
                        backgroundColor: `${service.accent}08`,
                      }}
                    >
                      {service.ideal}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

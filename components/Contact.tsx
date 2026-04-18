'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Button } from '@/components/ui/button'

const WA_NUMBER = '60173925380'
const WA_MESSAGE = 'Hi Ken, I found your portfolio and want to discuss a project!'

export function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [emailCopied, setEmailCopied] = useState(false)

  const openWhatsApp = () => {
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`, '_blank')
  }

  const copyEmail = async () => {
    await navigator.clipboard.writeText('tzekeneci@gmail.com')
    setEmailCopied(true)
    setTimeout(() => setEmailCopied(false), 2000)
  }

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden" ref={ref}>
      {/* Dramatic background */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00f5ff]/30 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#00f5ff]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Urgency tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#ff4d6d]/10 border border-[#ff4d6d]/30 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#ff4d6d] animate-pulse" />
            <span className="font-mono text-xs text-[#ff4d6d] font-bold uppercase tracking-widest">
              Only 3 slots open for May 2026
            </span>
          </div>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-center mb-16"
        >
          <h2 className="font-grotesk font-black text-4xl sm:text-5xl lg:text-7xl leading-tight text-white mb-6">
            Ready to outpace
            <br />
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #00f5ff 30%, #ff4d6d)' }}>
              your competition?
            </span>
          </h2>
          <p className="font-grotesk text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
            Tell me about your business. I'll tell you exactly what I'd build and why it'll work.
            No pitch decks. No agency jargon. Just a straight conversation.
          </p>
        </motion.div>

        {/* CTA Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12"
        >
          {/* WhatsApp */}
          <button
            onClick={openWhatsApp}
            className="group p-6 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/5 hover:bg-[#25D366]/10 hover:border-[#25D366]/60 transition-all duration-300 text-left hover:shadow-[0_0_40px_rgba(37,211,102,0.15)]"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#25D366]/20 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <p className="font-grotesk font-bold text-white text-sm">WhatsApp Me</p>
                <p className="font-mono text-xs text-[#25D366]/80">Fastest response</p>
              </div>
            </div>
            <p className="font-mono text-xs text-white/40">
              Typically replies within 1 hour during business hours.
            </p>
            <div className="mt-3 flex items-center gap-1.5 font-mono text-xs text-[#25D366] group-hover:gap-2.5 transition-all">
              Open WhatsApp
              <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
            </div>
          </button>

          {/* Email */}
          <button
            onClick={copyEmail}
            className="group p-6 rounded-2xl border border-[#00f5ff]/20 bg-[#00f5ff]/3 hover:bg-[#00f5ff]/8 hover:border-[#00f5ff]/40 transition-all duration-300 text-left"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#00f5ff]/10 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-[#00f5ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="font-grotesk font-bold text-white text-sm">Email</p>
                <p className="font-mono text-xs text-[#00f5ff]/60">tzekeneci@gmail.com</p>
              </div>
            </div>
            <p className="font-mono text-xs text-white/40">
              Good for detailed briefs or project specs.
            </p>
            <div className="mt-3 flex items-center gap-1.5 font-mono text-xs text-[#00f5ff]">
              {emailCopied ? '✓ Copied!' : 'Click to copy'}
            </div>
          </button>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-6 text-center"
        >
          <a
            href="https://kenteach.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-white/30 hover:text-[#00f5ff] transition-colors flex items-center gap-1.5"
          >
            ↗ kenteach.com
          </a>
          <span className="w-1 h-1 rounded-full bg-[#333]" />
          <a
            href="https://t.me/kenteach"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-white/30 hover:text-[#00f5ff] transition-colors flex items-center gap-1.5"
          >
            ↗ Telegram Community
          </a>
          <span className="w-1 h-1 rounded-full bg-[#333]" />
          <a
            href="mailto:tzekeneci@gmail.com"
            className="font-mono text-xs text-white/30 hover:text-[#00f5ff] transition-colors"
          >
            tzekeneci@gmail.com
          </a>
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center font-mono text-xs text-white/15 mt-8"
        >
          Based in Penang · Available for remote work Malaysia-wide · International clients welcome
        </motion.p>
      </div>
    </section>
  )
}

'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

const ICONS = ['⚡', '🔐', '🔒', '📘', '🗄️', '🛡️']

export default function Features() {
  const { lang } = useLang()
  const tx = t[lang].features
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="relative py-32 px-6">
      {/* Section title */}
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-xs font-mono text-teal-400 mb-3 tracking-widest uppercase">
            — features
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            {tx.title}
          </h2>
          <p className="mt-4 text-white/40 text-base">{tx.subtitle}</p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
          {tx.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group relative p-8 bg-[#0a0a0f] hover:bg-[#0d0d16] transition-colors cursor-default"
            >
              {/* Teal glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="absolute top-0 left-8 w-20 h-px bg-gradient-to-r from-transparent via-teal-400/50 to-transparent" />
              </div>

              <div className="text-2xl mb-4">{ICONS[i]}</div>

              <h3 className="font-mono text-sm text-teal-400 mb-2">
                {'{ '}
                {item.label}
                {' }'}
              </h3>

              <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

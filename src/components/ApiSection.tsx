'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

const TAG_COLORS: Record<string, string> = {
  Router: 'text-indigo-400 border-indigo-400/20 bg-indigo-400/5',
  Middleware: 'text-teal-400 border-teal-400/20 bg-teal-400/5',
  Utility: 'text-amber-400 border-amber-400/20 bg-amber-400/5',
  Utilidad: 'text-amber-400 border-amber-400/20 bg-amber-400/5',
}

export default function ApiSection() {
  const { lang } = useLang()
  const tx = t[lang].api
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-xs font-mono text-teal-400 mb-3 tracking-widest uppercase">
            — api
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            {tx.title}
          </h2>
        </motion.div>

        <div className="space-y-3">
          {tx.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex flex-col sm:flex-row sm:items-start gap-4 p-6 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all"
            >
              {/* Method */}
              <div className="sm:w-56 shrink-0">
                <span className="font-mono text-sm text-white/90 group-hover:text-teal-400 transition-colors">
                  {item.method}
                </span>
              </div>

              {/* Description */}
              <p className="flex-1 text-sm text-white/40 leading-relaxed">{item.desc}</p>

              {/* Tag */}
              <div className="shrink-0">
                <span className={`px-2 py-0.5 rounded border text-xs font-mono ${TAG_COLORS[item.tag] ?? 'text-white/30 border-white/10'}`}>
                  {item.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

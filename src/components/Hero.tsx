'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

const ThreeScene = dynamic(() => import('./ThreeScene'), { ssr: false })

const TYPED_STRINGS = [
  'auth.routes()',
  'auth.protect()',
  'auth.result()',
  'new Auth(prisma, secret, identities)',
]

function TypedText() {
  const [idx, setIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const target = TYPED_STRINGS[idx]
    const speed = deleting ? 40 : 80

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (displayed.length < target.length) {
          setDisplayed(target.slice(0, displayed.length + 1))
        } else {
          setTimeout(() => setDeleting(true), 1800)
        }
      } else {
        if (displayed.length > 0) {
          setDisplayed(prev => prev.slice(0, -1))
        } else {
          setDeleting(false)
          setIdx(prev => (prev + 1) % TYPED_STRINGS.length)
        }
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [displayed, deleting, idx])

  return (
    <span className="text-teal-400 font-mono">
      {displayed}
      <span className="animate-pulse">▋</span>
    </span>
  )
}

export default function Hero() {
  const { lang } = useLang()
  const tx = t[lang].hero
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(tx.install)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Three.js canvas background */}
      <ThreeScene />

      {/* Radial glow behind content */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-teal-500/5 blur-[120px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex items-center gap-2 px-3 py-1 rounded-full border border-teal-400/20 bg-teal-400/5 text-xs font-mono text-teal-400"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
          {tx.badge}
        </motion.div>

        {/* Typed subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-4 text-sm font-mono text-white/30 h-5"
        >
          <TypedText />
        </motion.p>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.1] text-white mb-6"
          style={{ whiteSpace: 'pre-line' }}
        >
          {tx.title.split('\n').map((line, i) => (
            <span key={i} className={i === 0 ? 'block' : 'block text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-indigo-400'}>
              {line}
            </span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-base sm:text-lg text-white/40 max-w-2xl leading-relaxed mb-10"
        >
          {tx.subtitle}
        </motion.p>

        {/* Install command */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex items-center gap-3 w-full max-w-md mb-8"
        >
          <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-lg bg-white/5 border border-white/10 font-mono text-sm text-white/70">
            <span className="text-teal-400 select-none">$</span>
            <span>{tx.install}</span>
          </div>
          <button
            onClick={handleCopy}
            className="px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-xs font-mono text-white/50 hover:text-teal-400 hover:border-teal-400/30 transition-all whitespace-nowrap"
          >
            {copied ? tx.copied : tx.copy}
          </button>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="flex items-center gap-4"
        >
          <a
            href="#quickstart"
            className="px-6 py-2.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-black text-sm font-semibold transition-colors"
          >
            {tx.cta}
          </a>
          <a
            href="https://github.com/DarkSevenX/express-authRouter"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 rounded-lg border border-white/10 text-sm font-mono text-white/50 hover:text-white/90 hover:border-white/20 transition-all"
          >
            {tx.github} →
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <div className="w-px h-12 bg-gradient-to-b from-teal-400/40 to-transparent animate-float" />
      </motion.div>
    </section>
  )
}

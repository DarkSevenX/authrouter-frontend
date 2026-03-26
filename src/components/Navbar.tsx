'use client'

import { motion } from 'framer-motion'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

export default function Navbar() {
  const { lang, toggle } = useLang()
  const tx = t[lang].nav

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-white/5 backdrop-blur-md bg-[#08080e]/70"
    >
      {/* Logo */}
      <span className="font-mono text-sm text-white/90 tracking-tight">
        <span className="text-teal-400">{'{ '}</span>
        express-authrouter
        <span className="text-teal-400">{' }'}</span>
      </span>

      {/* Right side */}
      <nav className="flex items-center gap-4">
        <a
          href="https://www.npmjs.com/package/express-authrouter"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-white/40 hover:text-white/80 transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
          {tx.npm}
        </a>

        <a
          href="https://github.com/DarkSevenX/express-authRouter"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-white/40 hover:text-white/80 transition-colors"
        >
          <GitHubIcon />
          {tx.github}
        </a>

        {/* Language toggle */}
        <button
          onClick={toggle}
          className="flex items-center gap-1 px-3 py-1 rounded-md border border-white/10 text-xs font-mono text-white/50 hover:text-white/90 hover:border-teal-400/40 transition-all"
        >
          <span className={lang === 'en' ? 'text-teal-400' : 'text-white/30'}>EN</span>
          <span className="text-white/20">/</span>
          <span className={lang === 'es' ? 'text-teal-400' : 'text-white/30'}>ES</span>
        </button>
      </nav>
    </motion.header>
  )
}

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

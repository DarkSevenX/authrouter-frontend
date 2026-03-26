'use client'

import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'

export default function Footer() {
  const { lang } = useLang()
  const tx = t[lang].footer

  return (
    <footer className="relative border-t border-white/5 py-12 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-xs text-white/20">
          <span className="text-teal-400/60">{'{ '}</span>
          express-authrouter
          <span className="text-teal-400/60">{' }'}</span>
        </span>

        <p className="text-xs font-mono text-white/20 text-center">
          {tx.tagline}
        </p>

        <div className="flex items-center gap-4 text-xs font-mono text-white/20">
          <span>
            {tx.made}{' '}
            <a
              href="https://github.com/DarkSevenX"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-400/60 hover:text-teal-400 transition-colors"
            >
              DarkSevenX
            </a>
          </span>
          <span>·</span>
          <a
            href="https://github.com/DarkSevenX/express-authRouter/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/40 transition-colors"
          >
            {tx.license}
          </a>
        </div>
      </div>
    </footer>
  )
}

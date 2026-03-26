'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '@/context/LanguageContext'
import { t } from '@/lib/translations'
import CodeBlock from './CodeBlock'

const CODE = `import express from 'express'
import { PrismaClient } from '@prisma/client'
import Auth from 'express-authrouter'

const app = express()
const prisma = new PrismaClient()
app.use(express.json())

const auth = new Auth(prisma, process.env.JWT_SECRET, ['email'], {
  expiresIn: '7d',     // JWT expiry
  userModel: 'user',   // Prisma model name
})

// ✦ Public routes: POST /auth/register  POST /auth/login
app.use('/auth', auth.routes())

// ✦ Protected route — req.user.id is available here
app.get('/profile', auth.protect(), (req, res) => {
  res.json({ userId: req.user?.id })
})

app.listen(3000)`

export default function QuickStart() {
  const { lang } = useLang()
  const tx = t[lang].quickstart
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="quickstart" ref={ref} className="relative py-32 px-6">
      {/* Background accent */}
      <div className="absolute inset-0 flex justify-center pointer-events-none">
        <div className="w-px h-full bg-gradient-to-b from-transparent via-teal-400/10 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-xs font-mono text-teal-400 mb-3 tracking-widest uppercase">
            — quick start
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            {tx.title}
          </h2>
          <p className="mt-4 text-white/40 text-base">{tx.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <CodeBlock code={CODE} />
        </motion.div>
      </div>
    </section>
  )
}

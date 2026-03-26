import type { Metadata } from 'next'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'

export const metadata: Metadata = {
  title: 'express-authrouter — Plug-and-play auth for Express + Prisma',
  description:
    'Drop-in JWT authentication router for Express and Prisma. Register, login, and protect routes in minutes. TypeScript ready.',
  keywords: ['express', 'auth', 'jwt', 'prisma', 'typescript', 'nodejs'],
  openGraph: {
    title: 'express-authrouter',
    description: 'Plug-and-play JWT auth for Express + Prisma',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}

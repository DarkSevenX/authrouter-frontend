import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import QuickStart from '@/components/QuickStart'
import ApiSection from '@/components/ApiSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#08080e]">
      <Navbar />
      <Hero />

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <Features />

      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <QuickStart />

      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <ApiSection />

      <Footer />
    </main>
  )
}

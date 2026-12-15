import ComingSoonTicker from '@/components/layout/ComingSoonTicker'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HowItWorksSection from '../components/HowItWorksSection'
import EarlyAccessSection from '../components/EarlyAccessSection'

/** Public "How It Works" page — Figma frame 234:473. */
export default function HowItWorks() {
  return (
    <div className="min-h-screen flex flex-col bg-surface-muted">
      <ComingSoonTicker />
      <Navbar />
      <main className="flex-1">
        <HowItWorksSection />
        <EarlyAccessSection />
      </main>
      <Footer />
    </div>
  )
}

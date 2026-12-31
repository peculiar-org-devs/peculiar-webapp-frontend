import LandingNavbar from '../components/LandingNavbar'
import HeroSection from '../components/HeroSection'
import TrustSection from '../components/TrustSection'
import TopVendorsSection from '../components/TopVendorsSection'
import StepsSection from '../components/StepsSection'
import VendorSearchSection from '../components/VendorSearchSection'
import QuiraSection from '../components/QuiraSection'
import ForVendorsSection from '../components/ForVendorsSection'
import LandingFooter from '../components/LandingFooter'

/** Public landing page — Figma frame 621:332. */
export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <LandingNavbar />
      <main>
        <HeroSection />
        <TrustSection />
        <TopVendorsSection />
        <div
          aria-hidden="true"
          className="h-28 sm:h-54 bg-[url(/landing/pattern-band.webp)] bg-cover bg-center"
        />
        <StepsSection />
        <VendorSearchSection />
        <QuiraSection />
        <ForVendorsSection />
      </main>
      <LandingFooter />
    </div>
  )
}

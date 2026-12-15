import { useState } from 'react'
import ComingSoonTicker from '@/components/layout/ComingSoonTicker'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WaitlistForm from '../components/WaitlistForm'
import TextRibbon from '@/components/decor/TextRibbon'
import WaitlistModal from '../components/WaitlistModal'

/**
 * Ribbon strands traced from the Figma "Waitlist Page" hero, in a 1167×750 box
 * (from below the navbar to the bottom of the hero).
 */
const RIBBON_STRANDS = [
  // One continuous band: in from the left edge, down, up and over, then diagonally behind the
  // form, out past the button, down, up into a loop and off the top-right corner
  'M -30 300 C 60 400 150 530 210 552 C 255 570 272 520 264 468 C 254 400 252 322 292 290 C 322 264 362 256 410 256 C 520 256 610 330 680 395 C 710 420 735 432 760 443 C 820 480 880 530 930 540 C 1010 555 1065 500 1080 420 C 1095 330 1060 270 1000 268 C 940 266 915 320 925 370 C 935 420 990 445 1060 430 C 1120 415 1130 330 1135 250 C 1140 160 1160 60 1190 -40',
]

// Signups go through Tally until the backend/database is back online
const TALLY_URL = 'https://tally.so/r/68OZkJ'

export default function Waitlist() {
  const [showModal, setShowModal] = useState(false)
  return (
    <div className="min-h-screen flex flex-col bg-violet-normal">
      <ComingSoonTicker />

      {/* NAVBAR */}
      <Navbar />
      <div className="relative">
        {/* HERO */}
        <div className="flex-1 bg-violet-normal mt-4 rounded-t-3xl px-6 pt-16 pb-[calc(19vw+3rem)] flex flex-col items-center text-center relative overflow-visible">
          {/* Pink "Plan it • Hype it • Party" ribbon behind the content (Figma "Waitlist Page");
              hidden on small screens, where it would cross the form */}
          <TextRibbon
            strands={RIBBON_STRANDS}
            viewBox="0 0 1167 750"
            bandClassName="stroke-pastel-pink"
            textClassName="fill-ink/80"
            bandWidth={46}
            fontSize={17}
            className="hidden sm:block"
          />

          {/* Headline */}
          <h1 className="relative z-10 text-3xl sm:text-5xl font-bold text-white leading-tight">
            Party Planning Just
            <span className="block mt-2 bg-black px-3 py-1 rounded-md w-fit mx-auto">
              Got Easier
            </span>
          </h1>

          {/* Sub */}
          <div className="relative z-10 flex items-center gap-3 mt-6 text-white text-sm flex-wrap justify-center">
            <img src="/lock.png" alt="" />
            <h1 className="text-white pr-2 py-1 font-bold text-xs border-r">
              100%
              <span className="block font-normal text-violet-light">
                Secure
              </span>
            </h1>
            <span className="text-violet-light">
              Turn your event dreams{' '}
              <span className="block">into a seamless reality.</span>
            </span>
          </div>

          {/* FORM */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center">
            <WaitlistForm
              redirectUrl={TALLY_URL}
              onSuccess={() => setShowModal(true)}
            />
          </div>

          {/* Clouds — the image scales with the width (1440×305), so the hero's bottom
              padding (19vw) keeps the form above them on wide screens */}
          <img
            src="/clouds.png"
            className="absolute left-0 w-full pointer-events-none z-20"
            style={{ bottom: '-40px' }}
          />
        </div>

        {/* FOOTER */}
        <Footer />
      </div>
      {/* MODAL */}
      {showModal && <WaitlistModal onClose={() => setShowModal(false)} />}
    </div>
  )
}

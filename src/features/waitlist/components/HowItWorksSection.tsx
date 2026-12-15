import type { ReactNode } from 'react'

type Step = {
  title: string
  description: ReactNode
  image: string
  /** Card background. Pastel tints from the Figma "How It Works" frame (234:473). */
  tint: string
  /** When set, the card is split: image on this tint, text on `tint` below. */
  imageTint?: string
  comingSoon?: boolean
}

const STEPS: Record<'account' | 'eventType' | 'discover' | 'chat' | 'manage', Step> = {
  account: {
    title: 'Create Your Account',
    description: 'Sign up using Email, Phone, or Google and get instant access to the Peculiar platform.',
    image: '/how-it-works/create-account.png',
    tint: 'bg-pastel-lavender',
  },
  eventType: {
    title: 'Select Your Event Type',
    description: (
      <>
        Clients choose the event they're planning so we can tailor recommendations: 💍 Wedding • 🎉 Birthday •
        🏠 Homecoming • 🕊️ Burial/Memorial • 🏢 Conference • ⛪ Religious • ➕ Other
      </>
    ),
    image: '/how-it-works/event-type.png',
    tint: 'bg-pastel-sky',
    imageTint: 'bg-pastel-cream',
    comingSoon: true,
  },
  discover: {
    title: 'Discover Trusted Vendors',
    description: 'Browse vendor profiles with photos, reviews, pricing, and ratings to find the perfect match for your event.',
    image: '/how-it-works/discover-vendors.png',
    tint: 'bg-pastel-pink',
  },
  chat: {
    title: 'Chat & Book Securely',
    description:
      'Message vendors, request quotes, and book with Peculiar Escrow Protection — pay a 30% deposit + 2% escrow fee for safe transactions.',
    image: '/how-it-works/chat-book.png',
    tint: 'bg-pastel-periwinkle',
    imageTint: 'bg-pastel-cream',
    comingSoon: true,
  },
  manage: {
    title: 'Manage Everything in One Place',
    description:
      'Track bookings, chat with vendors, and get smart recommendations from Peculiar Genie (AI Concierge) to make your event perfect.',
    image: '/how-it-works/manage-everything.png',
    tint: 'bg-pastel-mint',
  },
}

function StepImage({ src, className = '' }: { src: string; className?: string }) {
  return (
    <div className={`bg-white rounded-xl overflow-hidden flex items-end justify-center ${className}`}>
      <img src={src} alt="" className="w-full h-full object-contain object-bottom" loading="lazy" />
    </div>
  )
}

function StepText({ step }: { step: Step }) {
  return (
    <div className="relative">
      <h3 className="text-lg sm:text-xl font-medium text-ink">{step.title}</h3>
      <p className="mt-2 text-sm text-ink/80 leading-snug">{step.description}</p>
      {step.comingSoon && (
        <p
          aria-hidden="true"
          className="mt-4 -mr-6 text-5xl lg:text-6xl font-bold text-black/20 whitespace-nowrap"
        >
          COMING SOON
        </p>
      )}
    </div>
  )
}

function StepCard({ step, imageHeight }: { step: Step; imageHeight: string }) {
  if (step.imageTint) {
    // Split card: tinted image block on top, text block below
    return (
      <div className="flex flex-col gap-3 h-full">
        <div className={`${step.imageTint} rounded-2xl px-4 pt-4`}>
          <StepImage src={step.image} className={`rounded-b-none ${imageHeight}`} />
        </div>
        <div className={`${step.tint} rounded-2xl p-4 sm:p-5 flex-1 overflow-hidden`}>
          <StepText step={step} />
        </div>
      </div>
    )
  }
  return (
    <div className={`${step.tint} rounded-2xl p-4 sm:p-5 h-full flex flex-col gap-5`}>
      <StepImage src={step.image} className={imageHeight} />
      <StepText step={step} />
    </div>
  )
}

/** "How Does It Work?" section — Figma frame 234:473. */
export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-surface-muted px-4 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto">
        <header className="text-center max-w-md mx-auto">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink">How Does It Work?</h2>
          {/* TODO: subtitle copy is lorem ipsum in Figma */}
          <p className="mt-4 text-sm text-ink/80">
            Plan your event in a few simple steps, from finding the right vendors to paying them safely.
          </p>
        </header>

        {/* Row 1: wide card left, split card right (empty space between, as in Figma) */}
        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <StepCard step={STEPS.account} imageHeight="h-56 sm:h-72" />
          </div>
          <div className="lg:col-start-9 lg:col-span-4">
            <StepCard step={STEPS.eventType} imageHeight="h-44 sm:h-40" />
          </div>
        </div>

        {/* Row 2: three cards */}
        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1fr_1.4fr]">
          <StepCard step={STEPS.discover} imageHeight="h-56 sm:h-72" />
          <StepCard step={STEPS.chat} imageHeight="h-44 sm:h-48" />
          <StepCard step={STEPS.manage} imageHeight="h-56 sm:h-72" />
        </div>
      </div>
    </section>
  )
}

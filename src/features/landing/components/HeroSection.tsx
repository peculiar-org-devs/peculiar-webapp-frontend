import { Link } from '@tanstack/react-router'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Statements instead of the numbers in Figma, until there are real ones to show
const HIGHLIGHTS = [
  'A growing community of event professionals',
  'Everything your event needs, in one place',
  'Built for hosts and vendors',
]

const photoClass =
  'absolute w-[47.5%] rounded-[18px] border border-violet-light-active object-cover'

/** Big ring with the logo inside, half off the right edge. */
function HeroRing() {
  return (
    <div
      aria-hidden="true"
      className="absolute top-[354px] left-[calc(100%-29.5vw)] hidden size-[65.5vw] xl:block min-[1440px]:left-[calc(100%-397px)] min-[1440px]:size-[944px]"
    >
      <div className="absolute inset-0 rounded-full border-[56px] border-violet-light-active shadow-[25px_58px_4px_0_var(--color-violet-light-active)]" />
      {/* Dark arc that fades out towards the bottom left */}
      <div className="absolute inset-0 rounded-full bg-linear-[144deg] from-violet-normal from-12% to-transparent to-34% [mask:radial-gradient(closest-side,transparent_calc(100%-32px),black_calc(100%-31px))]" />
      <img
        src="/landing/logo-glyph.webp"
        alt=""
        className="absolute left-[15%] top-[29.7%] w-[22%] opacity-5"
      />
    </div>
  )
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-violet-light px-4 pt-32 pb-16 sm:px-8 lg:px-16 lg:pt-56 xl:min-h-[1120px]">
      <img
        src="/landing/hero-corner.svg"
        alt=""
        className="absolute -left-60 -top-60 max-w-none sm:-left-[43px] sm:-top-[100px]"
      />
      <HeroRing />

      <div className="relative mx-auto flex max-w-[816px] flex-col items-center text-center">
        <h1 className="text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl lg:leading-[74px]">
          Plan Your Perfect Event with Verified Professionals
        </h1>
        <p className="mt-4 max-w-[766px] text-lg text-ink-muted lg:text-[22px] lg:leading-[30px]">
          Find the right professionals. From planning and coordination to
          decorating, catering, and entertainment, connect with trusted experts
          who make every detail of your event seamless.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2 lg:mt-12">
          <Link
            to="/marketplace"
            className={cn(
              buttonVariants({ variant: 'accent', size: 'xl' }),
              'min-w-44 rounded-full shadow-lg shadow-primary-400/30',
            )}
          >
            Find Vendor
          </Link>
          {/* Asks for an account first when logged out */}
          <Link
            to="/vendor/onboarding"
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'xl' }),
              'min-w-44 rounded-full border border-violet-light-active px-4',
            )}
          >
            Become a Vendor
          </Link>
        </div>
      </div>

      <div className="relative mx-auto mt-14 flex max-w-[1312px] flex-col items-center gap-10 xl:mt-16 xl:flex-row xl:items-end xl:gap-5">
        <div
          aria-hidden="true"
          className="relative aspect-[458/405] w-full max-w-[458px] shrink-0"
        >
          <img
            src="/landing/hero-decorator.webp"
            alt=""
            className={cn(photoClass, 'right-0 top-0 h-[64%]')}
          />
          <img
            src="/landing/hero-dj.webp"
            alt=""
            className={cn(photoClass, 'bottom-0 left-[31.5%] h-[59.7%]')}
          />
          <img
            src="/landing/hero-saxophonist.webp"
            alt=""
            className={cn(photoClass, 'left-0 top-0 h-[59.7%]')}
          />
          <img
            src="/landing/hero-badge.svg"
            alt=""
            className="absolute bottom-0 left-0 w-[30%]"
          />
        </div>

        <ul className="w-full max-w-[458px] divide-y-2 divide-violet-light-active border-y-2 border-violet-light-active text-center text-xl text-violet-normal xl:mb-10 xl:max-w-[320px] xl:text-left min-[1440px]:max-w-[400px]">
          {HIGHLIGHTS.map((text) => (
            <li key={text} className="py-3">
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

import { Link } from '@tanstack/react-router'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const BENEFITS = [
  {
    title: 'Showcase your work',
    text: 'Build a professional portfolio.',
    image: '/landing/showcase.webp',
    imageClass: 'bg-showcase pt-5',
  },
  {
    title: 'Get discovered',
    text: 'Appear in searches from people planning events.',
    image: '/landing/discovered.webp',
  },
  {
    title: 'Get paid securely',
    text: "Receive your earnings through Peculiar's protected payment system.",
    image: '/landing/paid.webp',
  },
]

export default function ForVendorsSection() {
  return (
    <section className="px-4 py-16 sm:px-8 lg:px-16 lg:py-18">
      <div className="mx-auto max-w-[1312px]">
        <div className="text-center">
          <h2 className="text-3xl font-bold lg:text-[40px] lg:leading-tight">
            Turn your craft into more bookings.
          </h2>
          <p className="mt-4 text-lg text-ink-muted lg:text-2xl">
            Build your profile, showcase your work, connect with clients and get
            paid securely.
          </p>
        </div>

        <ul className="mt-12 flex flex-col gap-8 lg:mt-24 lg:gap-[78px]">
          {BENEFITS.map(({ title, text, image, imageClass }) => (
            <li
              key={title}
              className="flex min-h-[172px] items-stretch justify-between overflow-hidden rounded-[20px] border border-white bg-surface shadow-lg shadow-primary-400/15"
            >
              <div className="flex max-w-[694px] flex-col justify-center gap-1 px-5 py-4 lg:px-6">
                <h3 className="text-2xl font-medium lg:text-[32px] lg:leading-10">
                  {title}
                </h3>
                <p className="text-lg text-ink-muted lg:text-2xl">{text}</p>
              </div>
              <div
                className={cn(
                  'relative w-28 shrink-0 sm:w-[148px]',
                  imageClass,
                )}
              >
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  className={cn(
                    'object-cover',
                    imageClass
                      ? 'size-full object-top'
                      : 'absolute inset-0 size-full',
                  )}
                />
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap justify-center gap-4 lg:mt-24">
          <Link
            to="/how-it-works"
            className={cn(
              buttonVariants({ variant: 'ghost', size: 'xl' }),
              'min-w-44 rounded-full border border-violet-light-active shadow-md shadow-primary-400/20',
            )}
          >
            Learn More
          </Link>
          <Link
            to="/vendor/onboarding"
            className={cn(
              buttonVariants({ variant: 'accent', size: 'xl' }),
              'w-72 rounded-full font-bold shadow-md',
            )}
          >
            Join as a Vendor
          </Link>
        </div>
      </div>
    </section>
  )
}

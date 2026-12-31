import { Link } from '@tanstack/react-router'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// TODO: replace with real vendors once we have their permission and details. The Figma card
// also shows job success, rating, verified badge and availability: add them with real data.
const SAMPLE_VENDORS = [
  {
    name: 'Infinity MC',
    service: 'Ceremony handling service',
    image: '/landing/vendor-mc.webp',
  },
  {
    name: 'Crystal Studio',
    service: 'Photography & videography',
    image: '/landing/vendor-photographer.webp',
  },
  {
    name: 'Fluffy Bakes',
    service: "Baking n' decoration services",
    image: '/landing/vendor-baker.webp',
  },
]

export default function TopVendorsSection() {
  return (
    <section className="bg-yellow-light-hover px-4 py-16 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[1184px]">
        <h2 className="mx-auto max-w-[880px] text-center text-3xl font-bold tracking-tight lg:text-[40px] lg:leading-[74px]">
          Finding reliable event vendors shouldn&apos;t feel like a gamble.
        </h2>
        <div className="mt-12 flex items-center justify-between gap-4">
          <h3 className="rounded-full bg-violet-light px-5 py-2.5 text-xl text-violet-normal lg:text-2xl">
            Sample vendors
          </h3>
          <Link
            to="/marketplace"
            className={cn(buttonVariants({ variant: 'link' }), 'text-lg')}
          >
            See more
          </Link>
        </div>
        <p className="mt-4 text-lg text-ink-muted">
          These are sample profiles that show how vendors will appear on
          Peculiar.
        </p>
        <ul className="mt-8 grid gap-12 md:grid-cols-3 md:gap-8">
          {SAMPLE_VENDORS.map(({ name, service, image }) => (
            <li key={name}>
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  className="h-[268px] w-full object-cover"
                />
                <p className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-white px-4 py-2 text-center text-sm font-medium text-primary-400 shadow-sm">
                  Sample profile
                </p>
              </div>
              <div className="mt-3.5 px-1">
                <h4 className="text-2xl xl:text-[32px] xl:leading-10">
                  {name}
                </h4>
                <p className="mt-2 text-lg text-ink-muted xl:text-xl">
                  {service}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <Link
            to="/marketplace"
            className={cn(
              buttonVariants({ variant: 'soft', size: 'xl' }),
              'w-72 rounded-full font-bold shadow-md',
            )}
          >
            Browse marketplace
          </Link>
        </div>
      </div>
    </section>
  )
}

import { Fragment } from 'react'
import { LockKeyhole, ShieldCheck } from 'lucide-react'

const ITEMS = [
  { label: 'Verified Vendors', icon: ShieldCheck },
  { label: 'Escrow-Protected Payments', icon: LockKeyhole },
  { label: 'Secure Booking', icon: ShieldCheck },
]

export default function TrustSection() {
  return (
    <section className="px-4 py-16 sm:px-8 lg:pb-32">
      <h2 className="text-center text-3xl font-bold lg:text-[40px] lg:leading-tight">
        Verified vendors. Secure payments. Protected bookings.
      </h2>
      <div className="mt-10 flex flex-col items-center justify-center gap-3 lg:mt-24 lg:flex-row lg:gap-2">
        {ITEMS.map(({ label, icon: Icon }, i) => (
          <Fragment key={label}>
            {i > 0 && (
              <img
                src="/landing/trust-connector.svg"
                alt=""
                className="hidden min-w-0 lg:block"
              />
            )}
            <div className="flex w-full max-w-sm items-center gap-4 rounded-xl border border-violet-light bg-yellow-light-hover p-4 lg:w-auto">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-violet-normal/7 text-violet-normal">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-medium lg:whitespace-nowrap">
                {label}
              </span>
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  )
}

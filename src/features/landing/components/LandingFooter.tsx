import { Link } from '@tanstack/react-router'
import { Facebook, Instagram, Twitter } from 'lucide-react'

type FooterItem = { label: string; to?: '/marketplace' | '/vendor/onboarding' }

// TODO: items without `to` don't have a page yet
const COLUMNS: { title: string; items: FooterItem[] }[] = [
  {
    title: 'Browse Categories',
    items: [
      { label: 'Photographers', to: '/marketplace' },
      { label: 'Event Coordinators', to: '/marketplace' },
      { label: 'Decorators & Florists', to: '/marketplace' },
    ],
  },
  {
    title: 'For Vendors',
    items: [
      { label: 'Join Marketplace', to: '/vendor/onboarding' },
      { label: 'Success Stories' },
      { label: 'Vendor Guidelines' },
    ],
  },
  {
    title: 'Legal & Support',
    items: [
      { label: 'Customer Support' },
      { label: 'Privacy Policy' },
      { label: 'Terms of Use' },
    ],
  },
]

// TODO: replace with Peculiar's own profiles
const SOCIALS = [
  { label: 'Facebook', href: 'https://www.facebook.com', icon: Facebook },
  { label: 'Instagram', href: 'https://www.instagram.com', icon: Instagram },
  { label: 'X (Twitter)', href: 'https://www.x.com', icon: Twitter },
]

export default function LandingFooter() {
  return (
    <footer className="relative isolate bg-black px-6 pb-10 pt-16 text-white lg:px-25 lg:pt-20">
      <img
        src="/landing/footer.webp"
        alt=""
        className="absolute inset-0 -z-10 hidden size-full grayscale lg:block"
      />
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-[300px_auto_auto_auto] lg:justify-between">
          <div className="sm:col-span-3 lg:col-span-1">
            <p className="text-2xl font-bold">Peculiar</p>
            <p className="mt-4 text-sm leading-[22px] text-white/80">
              Connect with verified top-tier wedding planners, decorators,
              caterers, and entertainment professionals to craft your perfect
              custom event.
            </p>
          </div>
          {COLUMNS.map(({ title, items }) => (
            <div key={title}>
              <h2 className="font-semibold">{title}</h2>
              <ul className="mt-3 flex flex-col gap-3 text-sm text-white/80">
                {items.map(({ label, to }) => (
                  <li key={label}>
                    {to ? (
                      <Link
                        to={to}
                        className="hover:text-white hover:underline"
                      >
                        {label}
                      </Link>
                    ) : (
                      label
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-white pt-10 text-sm text-white/80 sm:flex-row">
          <p>
            Copyright © {new Date().getFullYear()} Peculiar Marketplace. All
            rights reserved.
          </p>
          <div className="flex gap-4 text-white">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="hover:opacity-80"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

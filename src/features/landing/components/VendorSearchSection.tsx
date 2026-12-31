import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import {
  BadgePercent,
  ListFilter,
  MapPin,
  Package,
  Search,
  Tag,
} from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

const FILTERS = [
  { label: 'Location', icon: MapPin },
  { label: 'Price', icon: Tag },
  { label: 'Package', icon: Package },
  { label: 'Job Success', icon: BadgePercent },
]

export default function VendorSearchSection() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const q = query.trim()
    navigate({ to: '/marketplace', search: q ? { q } : {} })
  }

  return (
    <section
      id="search-vendors"
      className="bg-yellow-light-hover px-4 py-16 sm:px-8 lg:px-16 lg:py-22"
    >
      <div className="mx-auto max-w-[1312px]">
        <h2 className="text-3xl lg:text-[40px] lg:leading-tight">
          Everything your event needs.
        </h2>
        <div className="mt-4 flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
          <form
            role="search"
            onSubmit={handleSubmit}
            className="w-full xl:max-w-[566px]"
          >
            <Field label="Search Vendor">
              <Input
                type="search"
                size="lg"
                icon={<Search />}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or category..."
                inputClassName="rounded-full"
              />
            </Field>
          </form>

          {/* TODO: these open the marketplace; it can't filter by these fields yet */}
          <div className="flex flex-wrap items-center gap-3 xl:gap-4">
            <Link
              to="/marketplace"
              className={cn(
                buttonVariants({ size: 'sm' }),
                'rounded-full px-6 text-base',
              )}
            >
              <ListFilter aria-hidden="true" />
              Filters
            </Link>
            {FILTERS.map(({ label, icon: Icon }) => (
              <Link
                key={label}
                to="/marketplace"
                className={cn(
                  buttonVariants({ variant: 'neutral', size: 'sm' }),
                  'rounded-full px-4 text-sm',
                )}
              >
                <Icon aria-hidden="true" />
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

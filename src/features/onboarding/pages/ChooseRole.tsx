import { useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ChampagneIcon, MarketStallIcon } from '../components/RoleIcons'

type Role = 'host' | 'vendor'

const roles: Array<{ value: Role; label: string; icon: ReactNode }> = [
  {
    value: 'host',
    label: 'Event Host',
    icon: <ChampagneIcon className="size-[46%]" />,
  },
  {
    value: 'vendor',
    label: 'Vendor',
    icon: <MarketStallIcon className="size-[40%]" />,
  },
]

/** "How do we describe you?" role picker shown after signup — Figma Wireframe 7/9 (799:1527, 893:968). */
export default function ChooseRole() {
  const navigate = useNavigate()
  const [role, setRole] = useState<Role | null>(null)

  function handleContinue() {
    // TODO: save the role in the backend once there's an endpoint for it
    // (UsersService.selectRole exists but no controller exposes it yet).
    navigate({ to: role === 'vendor' ? '/vendor/onboarding' : '/marketplace' })
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-4 py-10 md:px-20 md:py-16">
      <div className="w-full max-w-5xl rounded-3xl bg-white px-6 py-10 shadow-[0_2px_40px_0] shadow-violet-normal/10 md:px-16 md:py-14">
        <h1 className="text-center text-3xl font-bold text-violet-normal md:text-5xl">
          How do we describe you?
        </h1>

        <div
          role="radiogroup"
          aria-label="Choose your role"
          className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-4 md:mt-16 md:gap-10"
        >
          {roles.map(({ value, label, icon }) => {
            const selected = role === value
            return (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setRole(value)}
                className="group flex cursor-pointer flex-col items-center gap-4 rounded-2xl outline-none md:gap-8"
              >
                <span
                  className={cn(
                    'flex aspect-square w-full max-w-75 items-center justify-center rounded-2xl border transition-[color,background-color,border-color,box-shadow] duration-200 ease-out',
                    'group-focus-visible:ring-3 group-focus-visible:ring-violet-normal/30',
                    selected
                      ? 'border-violet-normal bg-violet-normal text-white shadow-lg'
                      : 'border-violet-normal/30 bg-white text-ink group-hover:border-violet-normal group-hover:bg-violet-light',
                  )}
                >
                  {icon}
                </span>
                <span
                  className={cn(
                    'text-lg font-medium transition-colors duration-200 md:text-3xl',
                    selected ? 'text-violet-normal' : 'text-ink',
                  )}
                >
                  {label}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-10 flex justify-center md:mt-16">
          <Button
            size="lg"
            icon={<ArrowRight />}
            disabled={!role}
            onClick={handleContinue}
            className="w-full max-w-86"
          >
            Continue
          </Button>
        </div>
      </div>
    </main>
  )
}

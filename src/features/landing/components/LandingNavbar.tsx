import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const linkClass = 'rounded-lg p-2.5 hover:text-primary-400 transition-colors'

function NavLinks() {
  return (
    <>
      <Link to="/landing" hash="search-vendors" className={linkClass}>
        Categories
      </Link>
      <Link to="/marketplace" className={linkClass}>
        Marketplace
      </Link>
      <Link to="/how-it-works" className={linkClass}>
        How it works
      </Link>
    </>
  )
}

function AuthLinks({ className }: { className?: string }) {
  const base = cn('rounded-full', className)
  return (
    <>
      <Link
        to="/signup"
        search={{ mode: 'login' }}
        className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), base)}
      >
        Log in
      </Link>
      <Link to="/signup" className={cn(buttonVariants({ size: 'lg' }), base)}>
        Sign up
      </Link>
    </>
  )
}

/** Floating navbar, drawn over the hero. */
export default function LandingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="absolute inset-x-0 top-4 lg:top-16 z-20 px-4">
      <div className="mx-auto max-w-[1148px] rounded-[32px] border border-violet-light-hover bg-white px-5 py-3 lg:px-8 lg:py-5">
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/landing"
            className="flex items-center gap-2.5 text-2xl font-bold text-violet-normal"
          >
            <img src="/logo-purple.png" alt="" className="h-6" />
            Peculiar
          </Link>

          <nav
            aria-label="Main"
            className="hidden lg:flex items-center gap-3.5 text-lg"
          >
            <NavLinks />
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <AuthLinks className="w-32" />
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="landing-menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {menuOpen && (
          <div id="landing-menu" className="lg:hidden pt-4 pb-2">
            <nav
              aria-label="Main"
              className="flex flex-col text-lg"
              onClick={() => setMenuOpen(false)}
            >
              <NavLinks />
            </nav>
            <div className="mt-4 flex gap-2">
              <AuthLinks className="flex-1" />
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

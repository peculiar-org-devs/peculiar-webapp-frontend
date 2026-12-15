import { useState } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const ChevronDownIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M7 10L12 15L17 10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const NavLink = ({ label }: { label: string }) => (
  <div className="flex items-center gap-1 cursor-pointer hover:opacity-80 transition">
    <span>{label}</span>
    <ChevronDownIcon />
  </div>
)

const MobileNavLink = ({ label }: { label: string }) => (
  <div className="flex justify-between items-center cursor-pointer hover:opacity-80 transition">
    <span>{label}</span>
    <ChevronDownIcon />
  </div>
)

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <div className="w-full flex justify-center mt-4 px-4">
      <div className="w-full max-w-6xl bg-white rounded-lg px-6 py-3 flex items-center justify-between shadow-sm">
        {/* Logo */}
        <div className="flex items-center gap-2 font-semibold text-violet-normal">
          <img src="/logo-purple.png" className="h-5" alt="Peculiar logo" />
          Peculiar
        </div>

        {/* Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-ink">
          <NavLink label="Platform" />
          <NavLink label="Solutions" />
          <NavLink label="Resources" />
          <NavLink label="Pricing" />
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Button variant="link" className="hidden md:inline-flex">
            Login
          </Button>

          {/* Hamburger (mobile only) */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="md:hidden flex-col gap-0"
          >
            <span
              className={`block w-5 h-[2px] bg-black transition-all duration-300 ${
                menuOpen ? 'rotate-45 translate-y-[6px]' : ''
              }`}
            ></span>

            <span
              className={`block w-5 h-[2px] bg-black my-1 transition-all duration-300 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            ></span>

            <span
              className={`block w-5 h-[2px] bg-black transition-all duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-[6px]' : ''
              }`}
            ></span>
          </Button>

          <Button
            variant="dark"
            icon={<ArrowRight />}
            className="hidden md:inline-flex"
          >
            Join Waitlist
          </Button>
        </div>
      </div>

      {/* MOBILE MENU (HALF SCREEN) */}
      <div
        className={`fixed top-0 left-0 right-0 mx-4 h-auto bg-white z-50 transform transition-transform duration-300 rounded-lg ${
          menuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
        role="navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {/* Top bar (same as navbar) */}
        <div className="flex items-center justify-between px-7 py-4 border-b">
          <div className="flex items-center gap-2 font-semibold text-violet-normal">
            <img src="/logo-purple.png" className="h-5" alt="Peculiar logo" />
            Peculiar
          </div>

          {/* Close (X) */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X aria-hidden="true" />
          </Button>
        </div>

        {/* Menu items */}
        <div className="flex flex-col px-6 py-6 gap-6 text-lg text-ink">
          <MobileNavLink label="Platform" />
          <MobileNavLink label="Solutions" />
          <MobileNavLink label="Resources" />
          <MobileNavLink label="Pricing" />
        </div>
      </div>
    </div>
  )
}

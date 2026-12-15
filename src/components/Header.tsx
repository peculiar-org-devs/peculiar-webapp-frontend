import { Link, useNavigate } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import {
  Home,
  LogOut,
  Menu,
  X,
  Search,
  Store,
  Calendar,
  User,
  FileText,
  ShieldAlert,
  MessageCircle,
} from 'lucide-react'
import { storage } from '../lib/storage'
import AuthModal from './AuthModal'
import NotificationBell from './NotificationBell'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const navigate = useNavigate()

  // Basic check for logged in user to show appropriate buttons
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    // Check if user exists in storage
    const user = storage.getUser()
    if (user) {
      setIsLoggedIn(true)
    }
  }, [])

  function handleLogout() {
    storage.clearUser()
    setIsLoggedIn(false)
    navigate({ to: '/' })
  }

  return (
    <>
      <header className="p-4 flex flex-row items-center justify-between border-b shadow-sm sticky top-0 z-40 bg-white border-yellow-normal">
        <div className="flex items-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(true)}
            className="text-violet-normal"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </Button>
          <h1 className="ml-4 text-xl font-bold tracking-tight text-violet-normal">
            <Link to="/" className="flex items-center gap-2">
              <img
                src="/logo-purple.png"
                alt="Peculiar Logo"
                className="h-8 object-contain"
              />
              <span className="hidden sm:inline-block font-satoshi">
                Peculiar
              </span>
            </Link>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/marketplace"
            className={cn(
              buttonVariants({ variant: 'link' }),
              'hidden sm:inline-flex gap-1.5',
            )}
          >
            <Search size={16} />
            Marketplace
          </Link>
          {isLoggedIn && (
            <Link
              to="/chat"
              aria-label="Messages"
              className={cn(
                buttonVariants({ variant: 'ghost', size: 'icon' }),
                'relative hidden sm:inline-flex rounded-full text-violet-normal',
              )}
            >
              <MessageCircle size={20} />
            </Link>
          )}
          {isLoggedIn ? (
            <>
              <NotificationBell />
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                className="text-violet-normal"
                aria-label="Log out"
                title="Log out"
              >
                <LogOut size={20} />
              </Button>
            </>
          ) : (
            <Button
              variant="secondary"
              onClick={() => setIsAuthModalOpen(true)}
              className="rounded-full px-6 shadow-md hover:shadow-lg"
            >
              Sign In
            </Button>
          )}
        </div>
      </header>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      {/* Navigation Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-yellow-normal">
          <div className="flex items-center gap-2">
            <img src="/logo-purple.png" alt="Peculiar Logo" className="h-8" />
            <span className="font-bold text-lg text-violet-normal">
              Navigation
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            className="text-muted-foreground"
            aria-label="Close menu"
          >
            <X size={24} />
          </Button>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface transition-colors mb-2 text-ink/70"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-xl shadow-sm transition-colors mb-2 font-medium bg-yellow-normal text-violet-normal',
            }}
          >
            <Home size={20} />
            <span>Home</span>
          </Link>
          <Link
            to="/marketplace"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface transition-colors mb-2 text-ink/70"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-xl shadow-sm transition-colors mb-2 font-medium bg-yellow-normal text-violet-normal',
            }}
          >
            <Search size={20} />
            <span>Marketplace</span>
          </Link>
          {isLoggedIn && (
            <>
              <Link
                to="/vendor/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface transition-colors mb-2 text-ink/70"
                activeProps={{
                  className:
                    'flex items-center gap-3 p-3 rounded-xl shadow-sm transition-colors mb-2 font-medium bg-yellow-normal text-violet-normal',
                }}
              >
                <Store size={20} />
                <span>Vendor Dashboard</span>
              </Link>
              <Link
                to="/bookings"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface transition-colors mb-2 text-ink/70"
                activeProps={{
                  className:
                    'flex items-center gap-3 p-3 rounded-xl shadow-sm transition-colors mb-2 font-medium bg-yellow-normal text-violet-normal',
                }}
              >
                <Calendar size={20} />
                <span>My Bookings</span>
              </Link>
              <Link
                to="/chat"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface transition-colors mb-2 text-ink/70"
                activeProps={{
                  className:
                    'flex items-center gap-3 p-3 rounded-xl shadow-sm transition-colors mb-2 font-medium bg-yellow-normal text-violet-normal',
                }}
              >
                <MessageCircle size={20} />
                <span>Messages</span>
              </Link>
              <Link
                to="/events"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface transition-colors mb-2 text-ink/70"
                activeProps={{
                  className:
                    'flex items-center gap-3 p-3 rounded-xl shadow-sm transition-colors mb-2 font-medium bg-yellow-normal text-violet-normal',
                }}
              >
                <FileText size={20} />
                <span>My Events</span>
              </Link>
              <Link
                to="/profile/edit"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface transition-colors mb-2 text-ink/70"
                activeProps={{
                  className:
                    'flex items-center gap-3 p-3 rounded-xl shadow-sm transition-colors mb-2 font-medium bg-yellow-normal text-violet-normal',
                }}
              >
                <User size={20} />
                <span>Edit Profile</span>
              </Link>
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface transition-colors mb-2 text-ink/70"
                activeProps={{
                  className:
                    'flex items-center gap-3 p-3 rounded-xl shadow-sm transition-colors mb-2 font-medium bg-yellow-normal text-violet-normal',
                }}
              >
                <ShieldAlert size={20} />
                <span>Admin Audit Portal</span>
              </Link>
            </>
          )}
        </nav>
      </aside>
    </>
  )
}

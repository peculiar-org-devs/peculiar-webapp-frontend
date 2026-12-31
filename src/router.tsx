import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
  useRouterState,
} from '@tanstack/react-router'
import Header from './components/Header'
import * as TanStackQueryProvider from './integrations/tanstack-query/root-provider'
import SplashCarousel from './components/SplashCarousel'
import Signup from './features/auth/pages/Signup'
import ChooseRole from './features/onboarding/pages/ChooseRole'
import Landing from './features/landing/pages/Landing'
import Waitlist from './features/waitlist/pages/Waitlist'
import HowItWorks from './features/waitlist/pages/HowItWorks'
import VendorOnboarding from './features/vendors/pages/VendorOnboarding'
import VendorDashboard from './features/vendors/pages/VendorDashboard'
import VerificationWizard from './features/vendors/pages/VerificationWizard'
import Marketplace from './features/marketplace/pages/Marketplace'
import VendorProfilePage from './features/marketplace/pages/VendorProfilePage'
import MyBookings from './features/bookings/pages/MyBookings'
import MyEvents from './features/events/pages/MyEvents'
import ProfileEdit from './features/profile/pages/ProfileEdit'
import AdminPortalView from './features/admin/pages/AdminPortalView'
import BookingDetailPage from './features/bookings/pages/BookingDetailPage'
import ChatView from './features/chat/pages/ChatView'
import { storage } from './lib/storage'

// Root Route
const rootRoute = createRootRoute({
  component: () => {
    const pathname = useRouterState({
      select: (state) => state.location.pathname,
    })

    const hideHeader =
      pathname.startsWith('/signup') ||
      pathname.startsWith('/signin') ||
      pathname.startsWith('/vendor/onboarding') ||
      pathname.startsWith('/landing') ||
      pathname.startsWith('/waitlist') ||
      pathname.startsWith('/how-it-works') ||
      pathname.startsWith('/choose-role')

    return (
      <>
        {!hideHeader && <Header />}
        <Outlet />
      </>
    )
  },
})

// Home Route — requires authentication
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    if (!storage.isAuthenticated()) {
      throw redirect({ to: '/waitlist' })
    }
  },
  component: SplashCarousel,
})

// ✅ Signup Route — only for unauthenticated users
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/signup',
  // /signup?mode=login opens the sign-in form
  validateSearch: (search): { mode?: 'login' } =>
    search.mode === 'login' ? { mode: 'login' } : {},
  beforeLoad: () => {
    if (storage.isAuthenticated()) {
      throw redirect({ to: '/' })
    }
  },
  component: Signup,
})
// Choose Role — shown after signup, requires authentication
const chooseRoleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/choose-role',
  beforeLoad: () => {
    if (!storage.isAuthenticated()) {
      throw redirect({ to: '/signup' })
    }
  },
  component: ChooseRole,
})

// Landing page — public route
// TODO: move to `/` for logged-out visitors once we launch (today `/` sends them to the waitlist)
const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/landing',
  component: Landing,
})

// Waitlist Route — public route
const waitlistRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/waitlist',
  component: Waitlist,
})

// How It Works — public route
const howItWorksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/how-it-works',
  component: HowItWorks,
})

// Vendor Onboarding — requires authentication
const vendorOnboardingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/vendor/onboarding',
  beforeLoad: () => {
    if (!storage.isAuthenticated()) {
      throw redirect({ to: '/signup' })
    }
  },
  component: VendorOnboarding,
})

// Vendor Dashboard — requires authentication
const vendorDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/vendor/dashboard',
  beforeLoad: () => {
    if (!storage.isAuthenticated()) {
      throw redirect({ to: '/signup' })
    }
  },
  component: VendorDashboard,
})

// Vendor Verification — requires authentication
const vendorVerificationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/vendor/verification',
  beforeLoad: () => {
    if (!storage.isAuthenticated()) {
      throw redirect({ to: '/signup' })
    }
  },
  component: VerificationWizard,
})

// Marketplace — public route
const marketplaceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/marketplace',
  // /marketplace?q=... opens with that search
  validateSearch: (search): { q?: string } =>
    search.q ? { q: String(search.q) } : {},
  component: Marketplace,
})

// Vendor Public Profile — public route with dynamic param
const vendorProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/vendors/$vendorId',
  component: () => {
    const { vendorId } = vendorProfileRoute.useParams()
    return <VendorProfilePage vendorId={vendorId} />
  },
})

// Bookings — requires authentication
const bookingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/bookings',
  beforeLoad: () => {
    if (!storage.isAuthenticated()) {
      throw redirect({ to: '/signup' })
    }
  },
  component: MyBookings,
})

// My Events — requires authentication
const myEventsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/events',
  beforeLoad: () => {
    if (!storage.isAuthenticated()) {
      throw redirect({ to: '/signup' })
    }
  },
  component: MyEvents,
})

// Profile Edit — requires authentication
const profileEditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profile/edit',
  beforeLoad: () => {
    if (!storage.isAuthenticated()) {
      throw redirect({ to: '/signup' })
    }
  },
  component: ProfileEdit,
})

// Booking Detail — requires authentication
const bookingDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/bookings/$bookingId',
  beforeLoad: () => {
    if (!storage.isAuthenticated()) {
      throw redirect({ to: '/signup' })
    }
  },
  component: () => {
    const { bookingId } = bookingDetailRoute.useParams()
    return <BookingDetailPage bookingId={bookingId} />
  },
})

// Admin Portal — requires authentication
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  beforeLoad: () => {
    if (!storage.isAuthenticated()) {
      throw redirect({ to: '/signup' })
    }
  },
  component: AdminPortalView,
})

// Chat Interface — requires authentication
const chatRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/chat',
  beforeLoad: () => {
    if (!storage.isAuthenticated()) {
      throw redirect({ to: '/signup' })
    }
  },
  component: ChatView,
})

// ✅ Route Tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  chooseRoleRoute,
  landingRoute,
  waitlistRoute,
  howItWorksRoute,
  vendorOnboardingRoute,
  vendorDashboardRoute,
  vendorVerificationRoute,
  marketplaceRoute,
  vendorProfileRoute,
  bookingsRoute,
  myEventsRoute,
  profileEditRoute,
  bookingDetailRoute,
  adminRoute,
  chatRoute,
])

// React Query Context
const TanStackQueryProviderContext = TanStackQueryProvider.getContext()

// Router
const router = createRouter({
  routeTree,
  context: {
    ...TanStackQueryProviderContext,
  },
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
})

// Type Safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

export { router, TanStackQueryProviderContext }

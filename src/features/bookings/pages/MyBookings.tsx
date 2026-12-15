import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  CreditCard,
  ChevronRight,
} from 'lucide-react'
import { api } from '../../../lib/api'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface Booking {
  id: string
  totalPrice: number
  depositAmount: number
  status: string
  isDepositPaid: boolean
  createdAt: string
  event: { id: string; title: string; startDate: string; locationName: string }
  vendor: { id: string; businessName: string }
}

// Badge colors per status (classes from the design tokens)
const statusConfig: Record<
  string,
  { className: string; icon: typeof CheckCircle; label: string }
> = {
  PENDING: {
    className: 'bg-warning/10 text-warning',
    icon: Clock,
    label: 'Pending Approval',
  },
  APPROVED: {
    className: 'bg-success/10 text-success',
    icon: CheckCircle,
    label: 'Approved',
  },
  REJECTED: {
    className: 'bg-destructive/10 text-destructive',
    icon: XCircle,
    label: 'Rejected',
  },
  DEPOSIT_PAID: {
    className: 'bg-violet-light text-violet-normal',
    icon: CreditCard,
    label: 'Deposit Paid',
  },
  FULFILLED: {
    className: 'bg-success/10 text-success',
    icon: CheckCircle,
    label: 'Completed',
  },
  CANCELLED: {
    className: 'bg-muted text-muted-foreground',
    icon: AlertCircle,
    label: 'Cancelled',
  },
}

interface BookingGroups {
  asOrganizer: Booking[]
  asVendor: Booking[]
}

export default function MyBookings() {
  const [bookingGroups, setBookingGroups] = useState<BookingGroups>({
    asOrganizer: [],
    asVendor: [],
  })
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'client' | 'vendor'>('client')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState({ client: 1, vendor: 1 })
  const [total, setTotal] = useState({ client: 0, vendor: 0 })
  const limit = 20

  const fetchBookings = () => {
    setLoading(true)
    api
      .get<any>(`/bookings/my?page=${page}&limit=${limit}`)
      .then((data) => {
        setBookingGroups({
          asOrganizer: data.asOrganizer.data || data.asOrganizer,
          asVendor: data.asVendor.data || data.asVendor,
        })
        if (data.asOrganizer.meta) {
          setTotalPages((prev) => ({
            ...prev,
            client: data.asOrganizer.meta.totalPages,
          }))
          setTotal((prev) => ({ ...prev, client: data.asOrganizer.meta.total }))
        }
        if (data.asVendor.meta) {
          setTotalPages((prev) => ({
            ...prev,
            vendor: data.asVendor.meta.totalPages,
          }))
          setTotal((prev) => ({ ...prev, vendor: data.asVendor.meta.total }))
        }
        if (data.asVendor.length > 0 && data.asOrganizer.length === 0) {
          setActiveTab('vendor')
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchBookings()
  }, [page])

  const handleUpdateStatus = async (bookingId: string, status: string) => {
    try {
      await api.put(`/bookings/${bookingId}/status`, { status })
      fetchBookings()
    } catch (err: any) {
      alert(err.message || 'Action failed')
    }
  }

  const handlePay = async (bookingId: string, amount: number) => {
    try {
      const result = await api.post<{ authorization_url: string }>(
        '/payments/initialize',
        {
          bookingId,
          amount,
        },
      )
      if (result.authorization_url) {
        window.location.href = result.authorization_url
      }
    } catch (err: any) {
      alert(err.message || 'Payment failed')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          className="w-8 h-8 border-3 rounded-full border-t-transparent border-violet-normal border-t-transparent"
        />
      </div>
    )
  }

  const currentBookings =
    activeTab === 'client' ? bookingGroups.asOrganizer : bookingGroups.asVendor
  const hasMultipleRoles = bookingGroups.asVendor.length > 0
  const currentTotalPages =
    activeTab === 'client' ? totalPages.client : totalPages.vendor
  const currentTotal = activeTab === 'client' ? total.client : total.vendor

  return (
    <div className="min-h-screen bg-surface font-satoshi">
      {/* Header */}
      <div className="py-10 px-6 bg-yellow-normal">
        <div className="max-w-3xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-violet-normal"
          >
            My Bookings
          </motion.h1>
          <p className="text-sm opacity-70 mt-1 text-violet-normal">
            Track your event vendor bookings and payments.
          </p>

          {/* Role Tabs */}
          {hasMultipleRoles && (
            <div className="flex gap-4 mt-8">
              <Button
                size="sm"
                variant={activeTab === 'client' ? 'primary' : 'ghost'}
                onClick={() => {
                  setActiveTab('client')
                  setPage(1)
                }}
                className={cn(
                  'rounded-full font-bold',
                  activeTab === 'client'
                    ? 'shadow-lg'
                    : 'text-violet-normal hover:bg-white/50',
                )}
              >
                As Client
              </Button>
              <Button
                size="sm"
                variant={activeTab === 'vendor' ? 'primary' : 'ghost'}
                onClick={() => {
                  setActiveTab('vendor')
                  setPage(1)
                }}
                className={cn(
                  'rounded-full font-bold',
                  activeTab === 'vendor'
                    ? 'shadow-lg'
                    : 'text-violet-normal hover:bg-white/50',
                )}
              >
                As Vendor
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Bookings List */}
      <div className="max-w-3xl mx-auto px-4 py-8">
        {currentBookings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-20 text-center"
          >
            <Calendar
              size={48}
              className="mx-auto mb-4 text-muted-foreground/60"
            />
            <h3 className="text-lg font-bold text-muted-foreground mb-1">
              No {activeTab === 'vendor' ? 'requests' : 'bookings'} yet
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              {activeTab === 'vendor'
                ? 'Your service requests will appear here once clients book you.'
                : 'Browse the marketplace to find and book your perfect vendor.'}
            </p>
            {activeTab === 'client' && (
              <a
                href="/marketplace"
                className="inline-block px-6 py-3 rounded-full font-semibold text-white shadow-md transition-all bg-violet-normal"
              >
                Explore Marketplace
              </a>
            )}
          </motion.div>
        ) : (
          <>
            <div className="flex flex-col gap-4">
              <AnimatePresence>
                {currentBookings.map((booking, i) => {
                  const config =
                    statusConfig[booking.status] || statusConfig.PENDING
                  const StatusIcon = config.icon

                  return (
                    <motion.div
                      key={booking.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                    >
                      <div className="p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-bold text-ink">
                              {booking.event?.title || 'Untitled Event'}
                            </h3>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {activeTab === 'client'
                                ? booking.vendor?.businessName
                                : 'Requested by client'}{' '}
                              • {booking.event?.locationName || 'TBD'}
                            </p>
                          </div>
                          <span
                            className={cn(
                              'inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold',
                              config.className,
                            )}
                          >
                            <StatusIcon size={12} />
                            {config.label}
                          </span>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            {booking.event?.startDate
                              ? new Date(
                                  booking.event.startDate,
                                ).toLocaleDateString('en-NG', {
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric',
                                })
                              : '—'}
                          </span>
                          <span className="flex items-center gap-1">
                            <CreditCard size={14} />₦
                            {Number(booking.totalPrice).toLocaleString()}
                          </span>
                        </div>

                        {/* CLIENT ACTIONS */}
                        {activeTab === 'client' &&
                          booking.status === 'APPROVED' &&
                          !booking.isDepositPaid && (
                            <Button
                              onClick={() =>
                                handlePay(
                                  booking.id,
                                  Number(booking.depositAmount),
                                )
                              }
                              icon={<CreditCard />}
                              iconPosition="left"
                              className="w-full"
                            >
                              Pay Deposit — ₦
                              {Number(booking.depositAmount).toLocaleString()}
                              <ChevronRight className="size-3.5" />
                            </Button>
                          )}

                        {/* VENDOR ACTIONS */}
                        {activeTab === 'vendor' &&
                          booking.status === 'PENDING' && (
                            <div className="flex gap-3">
                              <Button
                                variant="success"
                                onClick={() =>
                                  handleUpdateStatus(booking.id, 'APPROVED')
                                }
                                className="flex-1"
                              >
                                Approve
                              </Button>
                              <Button
                                variant="neutral"
                                onClick={() =>
                                  handleUpdateStatus(booking.id, 'REJECTED')
                                }
                                className="flex-1"
                              >
                                Reject
                              </Button>
                            </div>
                          )}
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>

            {/* Pagination */}
            {currentTotalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                <Button
                  variant="neutral"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <span className="text-sm text-ink/70">
                  Page {page} of {currentTotalPages} ({currentTotal} total)
                </span>
                <Button
                  variant="neutral"
                  onClick={() =>
                    setPage((p) => Math.min(currentTotalPages, p + 1))
                  }
                  disabled={page === currentTotalPages}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

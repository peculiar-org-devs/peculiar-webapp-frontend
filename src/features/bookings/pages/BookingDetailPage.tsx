import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Calendar,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Star,
} from 'lucide-react'
import { api } from '../../../lib/api'
import ReviewModal from '../components/ReviewModal'
import { Button } from '@/components/ui/button'

interface BookingDetail {
  id: string
  status: string
  totalPrice: number
  depositAmount: number
  isDepositPaid: boolean
  eventDate: string
  location: string
  vendor: {
    id: string
    businessName: string
  }
  event: {
    id: string
    title: string
    eventType: string
  }
}

interface TimelineItem {
  id: string
  status: string
  note: string
  createdAt: string
}

export default function BookingDetailPage({
  bookingId,
}: {
  bookingId: string
}) {
  const [booking, setBooking] = useState<BookingDetail | null>(null)
  const [timeline, setTimeline] = useState<TimelineItem[]>([])
  const [loading, setLoading] = useState(true)
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false)

  useEffect(() => {
    Promise.allSettled([
      api.get<BookingDetail>(`/bookings/${bookingId}`),
      api.get<TimelineItem[]>(`/bookings/${bookingId}/timeline`),
    ]).then(([bookingRes, timelineRes]) => {
      if (bookingRes.status === 'fulfilled') setBooking(bookingRes.value)
      if (timelineRes.status === 'fulfilled')
        setTimeline(timelineRes.value || [])
      setLoading(false)
    })
  }, [bookingId])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          className="w-8 h-8 border-3 border-violet-normal border-t-transparent rounded-full"
        />
      </div>
    )
  }

  if (!booking) {
    return (
      <div className="min-h-screen p-8 text-center bg-surface font-satoshi">
        <AlertCircle
          size={48}
          className="mx-auto text-muted-foreground/60 mb-4"
        />
        <h2 className="text-xl font-bold text-ink/70">Booking Not Found</h2>
        <a
          href="/bookings"
          className="text-sm font-semibold text-violet-normal underline mt-2 inline-block"
        >
          Return to My Bookings
        </a>
      </div>
    )
  }

  const steps = [
    'PENDING',
    'APPROVED',
    'DEPOSIT_PAID',
    'FULFILLED',
    'COMPLETED',
  ]
  const currentStepIndex = steps.indexOf(booking.status)

  return (
    <div className="min-h-screen bg-surface p-6 font-satoshi">
      <div className="max-w-4xl mx-auto space-y-6">
        <a
          href="/bookings"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-ink"
        >
          <ArrowLeft size={16} />
          Back to Bookings
        </a>

        {/* Header Card */}
        <div className="bg-white p-6 rounded-2xl border border-border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-violet-normal">
              {booking.event?.eventType || 'Event Service'}
            </span>
            <h1 className="text-2xl font-bold text-ink mt-0.5">
              {booking.vendor?.businessName}
            </h1>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {new Date(booking.eventDate).toLocaleDateString()}
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={14} />
                {booking.location || 'Location Not Specified'}
              </span>
            </p>
          </div>
          <div className="text-left sm:text-right">
            <span className="text-xs text-muted-foreground">Total Price</span>
            <p className="text-2xl font-bold text-ink">
              ₦{booking.totalPrice?.toLocaleString()}
            </p>
            <span
              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold mt-1 ${
                booking.isDepositPaid
                  ? 'bg-success/10 text-success'
                  : 'bg-warning/10 text-warning'
              }`}
            >
              {booking.isDepositPaid ? 'Deposit Secured' : 'Deposit Pending'}
            </span>

            {booking.status === 'COMPLETED' && (
              <Button
                variant="secondary"
                size="sm"
                icon={<Star className="fill-current" />}
                iconPosition="left"
                onClick={() => setIsReviewModalOpen(true)}
                className="mt-3 w-full sm:w-auto"
              >
                Leave Review
              </Button>
            )}
          </div>
        </div>

        {/* Visual Timeline Stepper */}
        <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-6">
            Booking Stepper Progress
          </h3>
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-muted -translate-y-1/2 z-0" />
            {steps.map((step, idx) => {
              const isPassed = idx <= currentStepIndex
              return (
                <div
                  key={step}
                  className="relative z-10 flex flex-col items-center"
                >
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                      isPassed
                        ? 'bg-violet-dark text-white shadow-md'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {isPassed ? <CheckCircle2 size={18} /> : idx + 1}
                  </div>
                  <span
                    className={`text-[10px] font-semibold mt-2 ${isPassed ? 'text-violet-dark' : 'text-muted-foreground'}`}
                  >
                    {step.replace('_', ' ')}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Timeline Log */}
        <div className="bg-white p-6 rounded-2xl border border-border shadow-sm">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">
            Activity Audit History
          </h3>
          {timeline.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              No activity logged yet.
            </p>
          ) : (
            <div className="space-y-3">
              {timeline.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 text-xs border-l-2 border-violet-normal pl-3 py-1"
                >
                  <div>
                    <p className="font-bold text-ink">{item.status}</p>
                    <p className="text-muted-foreground text-[11px]">
                      {item.note}
                    </p>
                    <span className="text-[10px] text-muted-foreground mt-0.5 block">
                      {new Date(item.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        bookingId={booking.id}
        vendorName={booking.vendor?.businessName}
      />
    </div>
  )
}

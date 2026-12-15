import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Calendar,
  MapPin,
  FileText,
  DollarSign,
  ArrowLeft,
  Tag,
} from 'lucide-react'
import { api } from '../../../lib/api'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

interface EventType {
  id: string
  name: string
}

interface BookingFormProps {
  vendorId: string
  vendorName: string
  vendorBasePrice: number
  onSuccess: (bookingId: string) => void
  onCancel: () => void
}

export default function BookingForm({
  vendorId,
  vendorName,
  vendorBasePrice,
  onSuccess,
  onCancel,
}: BookingFormProps) {
  const [step, setStep] = useState(1)
  const [eventTypes, setEventTypes] = useState<EventType[]>([])
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const [eventData, setEventData] = useState({
    title: '',
    description: '',
    eventTypeId: '',
    startDate: '',
    locationName: '',
  })

  const [totalPrice, setTotalPrice] = useState(vendorBasePrice || 0)

  useEffect(() => {
    api
      .get<EventType[]>('/event-types')
      .then(setEventTypes)
      .catch(console.error)
  }, [])

  const depositAmount = Math.round(totalPrice * 0.3)
  const platformFee = Math.round(totalPrice * 0.02)
  const totalDueNow = depositAmount + platformFee

  const handleEventChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setEventData({ ...eventData, [e.target.name]: e.target.value })
    setErrorMsg('')
  }

  const handleSubmit = async () => {
    setLoading(true)
    setErrorMsg('')

    try {
      // Step 1: Create the event
      const event = await api.post<{ id: string }>('/events', {
        title: eventData.title,
        description: eventData.description,
        eventTypeId: eventData.eventTypeId,
        startDate: new Date(eventData.startDate).toISOString(),
        locationName: eventData.locationName,
      })

      // Step 2: Create the booking
      const booking = await api.post<{ id: string }>('/bookings', {
        eventId: event.id,
        vendorId,
        totalPrice,
      })

      onSuccess(booking.id)
    } catch (error: any) {
      setErrorMsg(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="font-satoshi">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={onCancel}
          aria-label="Back"
          className="text-violet-normal"
        >
          <ArrowLeft />
        </Button>
        <div>
          <h2 className="text-xl font-bold text-violet-normal">
            Book {vendorName}
          </h2>
          <p className="text-xs text-muted-foreground">Step {step} of 2</p>
        </div>
      </div>

      {/* Step Dots */}
      <div className="flex gap-2 mb-6">
        {[1, 2].map((s) => (
          <div
            key={s}
            className={`h-1.5 flex-1 rounded-full transition-all ${step >= s ? 'bg-violet-normal' : 'bg-border'}`}
          />
        ))}
      </div>

      {/* Step 1: Event Details */}
      {step === 1 && (
        <motion.div
          key="step1"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4"
        >
          <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
            Event Details
          </h3>

          <Input
            icon={<FileText />}
            name="title"
            value={eventData.title}
            onChange={handleEventChange}
            placeholder="Event Title (e.g. Jane's Wedding)"
            required
          />

          <Select
            icon={<Tag />}
            name="eventTypeId"
            value={eventData.eventTypeId}
            onChange={handleEventChange}
            required
          >
            <option value="">Select event type...</option>
            {eventTypes.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </Select>

          <Input
            icon={<Calendar />}
            name="startDate"
            type="datetime-local"
            value={eventData.startDate}
            onChange={handleEventChange}
            required
          />

          <Input
            icon={<MapPin />}
            name="locationName"
            value={eventData.locationName}
            onChange={handleEventChange}
            placeholder="Venue / Location"
          />

          <Textarea
            name="description"
            value={eventData.description}
            onChange={handleEventChange}
            rows={3}
            placeholder="Additional details for the vendor..."
          />

          <Button
            onClick={() => setStep(2)}
            disabled={
              !eventData.title || !eventData.eventTypeId || !eventData.startDate
            }
            className="w-full mt-2"
          >
            Next: Pricing
          </Button>
        </motion.div>
      )}

      {/* Step 2: Pricing & Confirm */}
      {step === 2 && (
        <motion.div
          key="step2"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-4"
        >
          <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
            Pricing & Confirmation
          </h3>

          <Input
            icon={<DollarSign />}
            type="number"
            value={totalPrice}
            onChange={(e) => {
              setTotalPrice(Number(e.target.value))
              setErrorMsg('')
            }}
            placeholder="Agreed Total Price (₦)"
            min="0"
          />

          {/* Escrow Breakdown */}
          <div className="bg-surface rounded-xl p-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total agreed price</span>
              <span className="font-bold text-ink">
                ₦{totalPrice.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Deposit (30%)</span>
              <span className="font-medium text-ink/70">
                ₦{Math.round(totalPrice * 0.3).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Platform fee (2%)</span>
              <span className="font-medium text-ink/70">
                ₦{Math.round(totalPrice * 0.02).toLocaleString()}
              </span>
            </div>
            <div className="border-t pt-3 flex justify-between text-sm">
              <span className="font-bold text-violet-normal">You pay now</span>
              <span className="font-bold text-lg text-violet-normal">
                ₦{totalDueNow.toLocaleString()}
              </span>
            </div>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            Your deposit is held securely in escrow. The vendor receives it only
            after the event is marked as fulfilled. The remaining ₦
            {(totalPrice - depositAmount).toLocaleString()} is paid on event
            day.
          </p>

          {errorMsg && (
            <p className="text-sm text-destructive bg-destructive/10 p-2 rounded-md font-medium">
              {errorMsg}
            </p>
          )}

          <div className="flex gap-3 mt-2">
            <Button
              variant="neutral"
              onClick={() => setStep(1)}
              className="flex-1"
            >
              Back
            </Button>
            <Button
              onClick={handleSubmit}
              loading={loading}
              disabled={totalPrice <= 0}
              className="flex-1"
            >
              Confirm Booking
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  )
}

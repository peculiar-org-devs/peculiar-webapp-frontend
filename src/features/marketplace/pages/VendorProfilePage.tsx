import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Star,
  CheckCircle,
  MapPin,
  ArrowLeft,
  Calendar,
  MessageCircle,
} from 'lucide-react'
import { api } from '../../../lib/api'
import { storage } from '../../../lib/storage'
import BookingForm from '../../bookings/components/BookingForm'
import VendorReviews from '../components/VendorReviews'
import { Button } from '@/components/ui/button'

interface VendorProfile {
  id: string
  businessName: string
  bio: string
  basePrice: number
  rating: number
  isVerified: boolean
  portfolioUrls: string[]
  category: { id: string; name: string }
  createdAt: string
}

export default function VendorProfilePage({ vendorId }: { vendorId: string }) {
  const [vendor, setVendor] = useState<VendorProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [showBooking, setShowBooking] = useState(false)

  useEffect(() => {
    api
      .get<VendorProfile>(`/vendors/${vendorId}`)
      .then(setVendor)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [vendorId])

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

  if (error || !vendor) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-surface font-satoshi p-6 text-center">
        <h2 className="text-xl font-bold text-ink/70 mb-2">Vendor Not Found</h2>
        <p className="text-muted-foreground mb-6">
          This vendor profile doesn't exist or has been removed.
        </p>
        <a href="/marketplace" className="underline text-violet-normal">
          Back to Marketplace
        </a>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-surface font-satoshi">
      {/* Back Button */}
      <div className="max-w-4xl mx-auto px-4 pt-4">
        <a
          href="/marketplace"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-ink transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Marketplace
        </a>
      </div>

      {/* Profile Header */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-sm overflow-hidden"
        >
          {/* Cover */}
          <div className="h-48 relative bg-yellow-normal">
            {vendor.portfolioUrls?.[0] && (
              <img
                src={vendor.portfolioUrls[0]}
                alt="Cover"
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>

          {/* Info */}
          <div className="p-6 -mt-8 relative">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg mb-4 border-4 border-white bg-violet-normal">
              {vendor.businessName.charAt(0)}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold flex items-center gap-2 text-violet-normal">
                  {vendor.businessName}
                  {vendor.isVerified && (
                    <CheckCircle size={20} className="text-success" />
                  )}
                </h1>
                <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-normal text-violet-normal">
                    {vendor.category?.name}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    Lagos, Nigeria
                  </span>
                  <span className="flex items-center gap-1 text-warning">
                    <Star size={14} fill="currentColor" />
                    {vendor.rating > 0 ? vendor.rating : 'New'}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  icon={<Calendar />}
                  iconPosition="left"
                  onClick={() => {
                    if (!storage.isAuthenticated()) {
                      window.location.href = '/signup'
                      return
                    }
                    setShowBooking(true)
                  }}
                  className="rounded-full px-6 shadow-md hover:shadow-lg"
                >
                  Book Now
                </Button>
                <Button
                  variant="neutral"
                  icon={<MessageCircle />}
                  iconPosition="left"
                  className="rounded-full"
                >
                  Chat
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Details Grid */}
      <div className="max-w-4xl mx-auto px-4 pb-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-sm p-6"
          >
            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3">
              About
            </h3>
            <p className="text-ink/70 text-sm leading-relaxed">
              {vendor.bio || 'This vendor has not added a description yet.'}
            </p>
          </motion.div>

          {/* Portfolio Grid */}
          {vendor.portfolioUrls && vendor.portfolioUrls.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-sm p-6"
            >
              <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-4">
                Portfolio
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {vendor.portfolioUrls.map((url, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.03 }}
                    className="aspect-square rounded-xl overflow-hidden cursor-pointer bg-muted"
                    onClick={() => setSelectedImage(url)}
                  >
                    <img
                      src={url}
                      alt={`Portfolio ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Reviews Widget */}
          <VendorReviews vendorId={vendor.id} />
        </div>

        {/* Right Column — Pricing Card */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl shadow-sm p-6 sticky top-24"
          >
            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3">
              Pricing
            </h3>
            <p className="text-3xl font-bold mb-1 text-violet-normal">
              ₦{vendor.basePrice?.toLocaleString() || '—'}
            </p>
            <p className="text-xs text-muted-foreground mb-6">
              Starting price per event
            </p>

            <Button
              onClick={() => {
                if (!storage.isAuthenticated()) {
                  window.location.href = '/signup'
                  return
                }
                setShowBooking(true)
              }}
              className="w-full shadow-md hover:shadow-lg"
            >
              Request Booking
            </Button>

            <div className="mt-6 space-y-3 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Member since</span>
                <span className="font-medium text-ink/70">
                  {new Date(vendor.createdAt).toLocaleDateString('en-NG', {
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Response time</span>
                <span className="font-medium text-ink/70">Under 2 hours</span>
              </div>
              <div className="flex justify-between">
                <span>Verification</span>
                <span
                  className={`font-medium ${vendor.isVerified ? 'text-success' : 'text-warning'}`}
                >
                  {vendor.isVerified ? 'Verified' : 'Pending'}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.img
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            src={selectedImage}
            alt="Portfolio fullscreen"
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
          />
        </motion.div>
      )}
      {/* Booking Modal */}
      <AnimatePresence>
        {showBooking && vendor && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowBooking(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ type: 'spring', bounce: 0.25 }}
              className="relative w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl z-10 p-6 max-h-[90vh] overflow-y-auto"
            >
              <BookingForm
                vendorId={vendor.id}
                vendorName={vendor.businessName}
                vendorBasePrice={vendor.basePrice}
                onSuccess={(_bookingId) => {
                  window.location.href = '/bookings'
                }}
                onCancel={() => setShowBooking(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

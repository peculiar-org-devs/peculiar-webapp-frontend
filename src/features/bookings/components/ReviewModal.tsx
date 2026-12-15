import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, X, MessageSquare } from 'lucide-react'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

interface ReviewModalProps {
  isOpen: boolean
  onClose: () => void
  bookingId: string
  vendorName: string
  onSuccess?: () => void
}

export default function ReviewModal({
  isOpen,
  onClose,
  bookingId: _bookingId,
  vendorName,
  onSuccess,
}: ReviewModalProps) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [comment, setComment] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (rating === 0) {
      setError('Please select a star rating.')
      return
    }

    setIsSubmitting(true)
    setError('')

    try {
      // API call to submit review
      // await api.post('/reviews', { bookingId, rating, comment });

      // Mock network delay
      await new Promise((res) => setTimeout(res, 800))

      if (onSuccess) onSuccess()
      onClose()
    } catch (err: any) {
      setError(err.message || 'Failed to submit review')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl z-10 overflow-hidden"
      >
        <div className="flex items-center justify-between p-6 border-b border-border bg-surface/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-violet-light rounded-full flex items-center justify-center text-violet-normal">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-ink">Leave a Review</h2>
              <p className="text-sm text-muted-foreground">For {vendorName}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full text-muted-foreground hover:text-ink"
          >
            <X />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && (
            <div className="p-3 text-sm text-destructive bg-destructive/10 rounded-xl border border-destructive/20">
              {error}
            </div>
          )}

          <div className="flex flex-col items-center gap-2">
            <span className="text-sm font-medium text-ink/70">
              How was your experience?
            </span>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  onClick={() => setRating(star)}
                  className="p-1 focus:outline-none transition-transform hover:scale-110 active:scale-95"
                >
                  <Star
                    className={`w-10 h-10 ${
                      star <= (hoveredRating || rating)
                        ? 'text-rating fill-rating'
                        : 'text-muted-foreground/60'
                    } transition-colors`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-ink/70 flex items-center gap-2">
              <MessageSquare size={16} />
              Share details of your experience
            </label>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What did you love? What could be improved? Your feedback helps others."
              required
            />
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              loading={isSubmitting}
              disabled={rating === 0}
              className="w-full"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Review'}
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

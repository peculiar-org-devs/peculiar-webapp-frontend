import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Star, User } from 'lucide-react'

interface Review {
  id: string
  rating: number
  comment: string
  createdAt: string
  user: {
    name: string
  }
}

export default function VendorReviews({ vendorId }: { vendorId: string }) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // api.get(`/vendors/${vendorId}/reviews`).then(setReviews).finally(() => setLoading(false));

    // Mock data for UI presentation
    setTimeout(() => {
      setReviews([
        {
          id: 'rev-1',
          rating: 5,
          comment:
            'Absolutely fantastic service! The team was highly professional and delivered exactly what was promised. Will definitely book again.',
          createdAt: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
          user: { name: 'Sarah J.' },
        },
        {
          id: 'rev-2',
          rating: 4,
          comment:
            'Great experience overall. They arrived a bit late but made up for it with excellent quality of work.',
          createdAt: new Date(Date.now() - 86400000 * 15).toISOString(),
          user: { name: 'Michael T.' },
        },
      ])
      setLoading(false)
    }, 800)
  }, [vendorId])

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-6 animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-6"></div>
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="flex gap-4">
              <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0"></div>
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/5"></div>
                <div className="h-16 bg-gray-200 rounded w-full mt-2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length
        ).toFixed(1)
      : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-sm p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">
          Client Reviews
        </h3>
        {reviews.length > 0 && (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 rounded-full border border-amber-100">
            <Star size={14} className="fill-amber-400 text-amber-400" />
            <span className="text-sm font-bold text-amber-700">
              {averageRating}
            </span>
            <span className="text-xs text-amber-600">({reviews.length})</span>
          </div>
        )}
      </div>

      {reviews.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
            <Star className="w-8 h-8 text-gray-300" />
          </div>
          <p className="text-gray-500 text-sm">No reviews yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="border-b border-gray-100 pb-6 last:border-0 last:pb-0"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-gray-400" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">
                        {review.user.name}
                      </h4>
                      <div className="flex items-center gap-1 mt-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={12}
                            className={
                              star <= review.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-gray-200'
                            }
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-gray-400">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                    {review.comment}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  )
}

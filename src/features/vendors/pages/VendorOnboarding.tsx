import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Building2,
  FileText,
  Tag,
  DollarSign,
  ChevronRight,
  CheckCircle,
} from 'lucide-react'
import { api } from '../../../lib/api'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

interface ServiceCategory {
  id: string
  name: string
  description: string
}

export default function VendorOnboarding() {
  const [step, setStep] = useState(1)
  const [categories, setCategories] = useState<ServiceCategory[]>([])
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState({
    businessName: '',
    bio: '',
    categoryId: '',
    basePrice: '',
  })

  useEffect(() => {
    api
      .get<ServiceCategory[]>('/vendors/categories')
      .then(setCategories)
      .catch(console.error)
  }, [])

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setErrorMsg('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')
    try {
      await api.post('/vendors', {
        businessName: formData.businessName,
        bio: formData.bio,
        categoryId: formData.categoryId,
        basePrice: parseFloat(formData.basePrice) || 0,
      })
      setSuccess(true)
    } catch (error: any) {
      setErrorMsg(error.message)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface font-satoshi p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-md w-full"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}
          >
            <CheckCircle
              size={64}
              className="mx-auto mb-4 text-violet-normal"
            />
          </motion.div>
          <h2 className="text-2xl font-bold mb-2 text-violet-normal">
            You're In!
          </h2>
          <p className="text-muted-foreground mb-6">
            Your vendor profile has been created. You can now manage your
            portfolio and start receiving bookings.
          </p>
          <a
            href="/"
            className="inline-block px-8 py-3 rounded-full font-semibold transition-all shadow-md hover:shadow-lg active:scale-95 text-white bg-violet-normal"
          >
            Go to Dashboard
          </a>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-surface font-satoshi">
      {/* Header Banner */}
      <div className="py-12 px-6 text-center bg-yellow-normal">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-4xl font-bold text-violet-normal"
        >
          Become a Vendor
        </motion.h1>
        <p className="mt-2 text-sm opacity-80 text-violet-normal">
          Set up your business profile and start connecting with clients.
        </p>
        {/* Step Indicator */}
        <div className="flex items-center justify-center mt-6 gap-2">
          {[1, 2].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  step >= s
                    ? 'bg-violet-normal text-white shadow-md'
                    : 'bg-white/50 text-muted-foreground'
                }`}
              >
                {s}
              </div>
              {s < 2 && (
                <ChevronRight className="text-violet-normal" size={16} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <div className="max-w-lg mx-auto px-4 py-8">
        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-5"
            >
              <h2 className="text-lg font-bold text-violet-normal">
                Business Details
              </h2>

              <Input
                icon={<Building2 />}
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                placeholder="Business Name"
                required
              />

              <Textarea
                icon={<FileText />}
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows={4}
                placeholder="Tell clients about your business..."
                required
              />

              <Button
                onClick={() => setStep(2)}
                disabled={!formData.businessName || !formData.bio}
                className="w-full"
              >
                Next: Service Details
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="bg-white rounded-2xl shadow-lg p-6 flex flex-col gap-5"
            >
              <h2 className="text-lg font-bold text-violet-normal">
                Service Details
              </h2>

              <Select
                icon={<Tag />}
                name="categoryId"
                value={formData.categoryId}
                onChange={handleChange}
                required
              >
                <option value="">Select a category...</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} — {cat.description}
                  </option>
                ))}
              </Select>

              <Input
                icon={<DollarSign />}
                name="basePrice"
                type="number"
                value={formData.basePrice}
                onChange={handleChange}
                placeholder="Starting Price (₦)"
                min="0"
              />

              {errorMsg && (
                <p className="text-sm text-destructive bg-destructive/10 p-2 rounded-md font-medium">
                  {errorMsg}
                </p>
              )}

              <div className="flex gap-3">
                <Button
                  variant="neutral"
                  onClick={() => setStep(1)}
                  className="flex-1"
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  loading={loading}
                  disabled={!formData.categoryId}
                  className="flex-1"
                >
                  Create Profile
                </Button>
              </div>
            </motion.div>
          )}
        </form>
      </div>
    </div>
  )
}

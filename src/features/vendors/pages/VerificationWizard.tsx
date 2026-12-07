import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Shield,
  Upload,
  FileText,
  Camera,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react'
import { api } from '../../../lib/api'

type Step = 'intro' | 'identity' | 'business' | 'facematch' | 'success'

export default function VerificationWizard() {
  const [currentStep, setCurrentStep] = useState<Step>('intro')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [, setVerificationStatus] = useState<any>(null)

  useEffect(() => {
    // Check if already verified
    api
      .get<{ status: string }>('/verification/me')
      .then((res) => {
        setVerificationStatus(res)
        if (res.status === 'VERIFIED') setCurrentStep('success')
      })
      .catch(console.error)
  }, [])

  const handleNext = (next: Step) => setCurrentStep(next)

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      // Mock API submit
      await new Promise((resolve) => setTimeout(resolve, 1500))
      // In real scenario: await api.post('/verification/submit', formData);
      setCurrentStep('success')
    } catch (err) {
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="p-8 text-center bg-gray-50/50 border-b border-gray-100">
          <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-primary-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            Get Verified on Peculiar
          </h1>
          <p className="text-gray-500 mt-2">
            Build trust with clients and unlock payouts
          </p>
        </div>

        {/* Dynamic Content */}
        <div className="p-8">
          <AnimatePresence mode="wait">
            {currentStep === 'intro' && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl">
                    <FileText className="w-6 h-6 text-gray-400 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        1. Identity Verification
                      </h3>
                      <p className="text-sm text-gray-500">
                        Government-issued ID (NIN, Passport, or Driver's
                        License)
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl">
                    <Upload className="w-6 h-6 text-gray-400 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        2. Business Documents
                      </h3>
                      <p className="text-sm text-gray-500">
                        CAC Registration or Utility Bill for address proof
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl">
                    <Camera className="w-6 h-6 text-gray-400 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        3. Face Match
                      </h3>
                      <p className="text-sm text-gray-500">
                        A quick selfie to match your ID
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    onClick={() => handleNext('identity')}
                    className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-full hover:bg-primary-700 transition-colors flex items-center gap-2"
                  >
                    Start Verification
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}

            {currentStep === 'identity' && (
              <motion.div
                key="identity"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-semibold">
                  Upload your Identity Document
                </h2>
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-12 text-center hover:bg-gray-50 cursor-pointer transition-colors">
                  <Upload className="w-10 h-10 text-gray-400 mx-auto mb-4" />
                  <p className="font-medium text-gray-700">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    NIN Slip, Passport, or Driver's License
                  </p>
                </div>
                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => handleNext('intro')}
                    className="px-6 py-3 text-gray-600 font-medium hover:bg-gray-100 rounded-full transition-colors flex items-center gap-2"
                  >
                    <ChevronLeft className="w-5 h-5" /> Back
                  </button>
                  <button
                    onClick={() => handleNext('business')}
                    className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-full hover:bg-primary-700 transition-colors flex items-center gap-2"
                  >
                    Next Step <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}

            {currentStep === 'business' && (
              <motion.div
                key="business"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-semibold">Business Verification</h2>
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-12 text-center hover:bg-gray-50 cursor-pointer transition-colors">
                  <Upload className="w-10 h-10 text-gray-400 mx-auto mb-4" />
                  <p className="font-medium text-gray-700">
                    Upload CAC Certificate (Optional) or Utility Bill
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Must clearly show business name and address
                  </p>
                </div>
                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => handleNext('identity')}
                    className="px-6 py-3 text-gray-600 font-medium hover:bg-gray-100 rounded-full transition-colors flex items-center gap-2"
                  >
                    <ChevronLeft className="w-5 h-5" /> Back
                  </button>
                  <button
                    onClick={() => handleNext('facematch')}
                    className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-full hover:bg-primary-700 transition-colors flex items-center gap-2"
                  >
                    Next Step <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}

            {currentStep === 'facematch' && (
              <motion.div
                key="facematch"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-semibold">Selfie Face Match</h2>
                <div className="aspect-video bg-gray-900 rounded-2xl flex items-center justify-center text-white flex-col gap-4">
                  <Camera className="w-12 h-12 text-gray-400" />
                  <p>Camera access required</p>
                  <button className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors text-sm">
                    Enable Camera
                  </button>
                </div>
                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => handleNext('business')}
                    className="px-6 py-3 text-gray-600 font-medium hover:bg-gray-100 rounded-full transition-colors flex items-center gap-2"
                  >
                    <ChevronLeft className="w-5 h-5" /> Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-full hover:bg-primary-700 transition-colors flex items-center gap-2 disabled:opacity-70"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit for Review'}
                    {!isSubmitting && <CheckCircle className="w-5 h-5" />}
                  </button>
                </div>
              </motion.div>
            )}

            {currentStep === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6 py-8"
              >
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-10 h-10 text-green-500" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Documents Submitted!
                  </h2>
                  <p className="text-gray-500 mt-2">
                    Our team is reviewing your verification. This usually takes
                    2-4 hours.
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-center gap-2 text-amber-600 bg-amber-50 px-4 py-3 rounded-lg inline-flex">
                    <AlertCircle className="w-5 h-5" />
                    <span className="font-medium text-sm">
                      Status: Review Pending
                    </span>
                  </div>
                </div>
                <div className="pt-4">
                  <a
                    href="/vendor/dashboard"
                    className="text-primary-600 font-semibold hover:underline"
                  >
                    Return to Dashboard
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

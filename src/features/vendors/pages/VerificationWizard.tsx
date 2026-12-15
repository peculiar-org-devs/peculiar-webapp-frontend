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
import { Button } from '@/components/ui/button'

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
      <div className="bg-white rounded-3xl shadow-sm border border-border overflow-hidden">
        {/* Header */}
        <div className="p-8 text-center bg-surface/50 border-b border-border">
          <div className="w-16 h-16 bg-violet-light rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-violet-normal" />
          </div>
          <h1 className="text-2xl font-bold text-ink">
            Get Verified on Peculiar
          </h1>
          <p className="text-muted-foreground mt-2">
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
                  <div className="flex gap-4 items-start p-4 bg-surface rounded-xl">
                    <FileText className="w-6 h-6 text-muted-foreground mt-1" />
                    <div>
                      <h3 className="font-semibold text-ink">
                        1. Identity Verification
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Government-issued ID (NIN, Passport, or Driver's
                        License)
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start p-4 bg-surface rounded-xl">
                    <Upload className="w-6 h-6 text-muted-foreground mt-1" />
                    <div>
                      <h3 className="font-semibold text-ink">
                        2. Business Documents
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        CAC Registration or Utility Bill for address proof
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start p-4 bg-surface rounded-xl">
                    <Camera className="w-6 h-6 text-muted-foreground mt-1" />
                    <div>
                      <h3 className="font-semibold text-ink">3. Face Match</h3>
                      <p className="text-sm text-muted-foreground">
                        A quick selfie to match your ID
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button
                    size="lg"
                    icon={<ChevronRight />}
                    onClick={() => handleNext('identity')}
                    className="rounded-full px-8"
                  >
                    Start Verification
                  </Button>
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
                <div className="border-2 border-dashed border-border rounded-2xl p-12 text-center hover:bg-surface cursor-pointer transition-colors">
                  <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                  <p className="font-medium text-ink/70">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    NIN Slip, Passport, or Driver's License
                  </p>
                </div>
                <div className="flex justify-between pt-4">
                  <Button
                    variant="ghost"
                    size="lg"
                    icon={<ChevronLeft />}
                    iconPosition="left"
                    onClick={() => handleNext('intro')}
                    className="rounded-full"
                  >
                    Back
                  </Button>
                  <Button
                    size="lg"
                    icon={<ChevronRight />}
                    onClick={() => handleNext('business')}
                    className="rounded-full px-8"
                  >
                    Next Step
                  </Button>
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
                <div className="border-2 border-dashed border-border rounded-2xl p-12 text-center hover:bg-surface cursor-pointer transition-colors">
                  <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-4" />
                  <p className="font-medium text-ink/70">
                    Upload CAC Certificate (Optional) or Utility Bill
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Must clearly show business name and address
                  </p>
                </div>
                <div className="flex justify-between pt-4">
                  <Button
                    variant="ghost"
                    size="lg"
                    icon={<ChevronLeft />}
                    iconPosition="left"
                    onClick={() => handleNext('identity')}
                    className="rounded-full"
                  >
                    Back
                  </Button>
                  <Button
                    size="lg"
                    icon={<ChevronRight />}
                    onClick={() => handleNext('facematch')}
                    className="rounded-full px-8"
                  >
                    Next Step
                  </Button>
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
                <div className="aspect-video bg-ink rounded-2xl flex items-center justify-center text-white flex-col gap-4">
                  <Camera className="w-12 h-12 text-muted-foreground" />
                  <p>Camera access required</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="bg-white/20 text-current hover:bg-white/30"
                  >
                    Enable Camera
                  </Button>
                </div>
                <div className="flex justify-between pt-4">
                  <Button
                    variant="ghost"
                    size="lg"
                    icon={<ChevronLeft />}
                    iconPosition="left"
                    onClick={() => handleNext('business')}
                    className="rounded-full"
                  >
                    Back
                  </Button>
                  <Button
                    size="lg"
                    icon={<CheckCircle />}
                    loading={isSubmitting}
                    onClick={handleSubmit}
                    className="rounded-full px-8"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit for Review'}
                  </Button>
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
                <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-10 h-10 text-success" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-ink">
                    Documents Submitted!
                  </h2>
                  <p className="text-muted-foreground mt-2">
                    Our team is reviewing your verification. This usually takes
                    2-4 hours.
                  </p>
                </div>
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center justify-center gap-2 text-warning bg-warning/10 px-4 py-3 rounded-lg inline-flex">
                    <AlertCircle className="w-5 h-5" />
                    <span className="font-medium text-sm">
                      Status: Review Pending
                    </span>
                  </div>
                </div>
                <div className="pt-4">
                  <a
                    href="/vendor/dashboard"
                    className="text-violet-normal font-semibold hover:underline"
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

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail, Lock, User, Chrome } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  })

  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setErrorMsg('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register'
      const body = isLogin
        ? { email: formData.email, password: formData.password }
        : {
            email: formData.email,
            password: formData.password,
            firstName: formData.firstName,
            lastName: formData.lastName,
            phone: '0000000000', // Stub requirement for backend
          }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || 'Something went wrong')
      }

      if (isLogin) {
        import('../lib/storage').then(({ storage }) => {
          storage.setUser({
            id: data.user.id,
            name:
              `${data.user.firstName || ''} ${data.user.lastName || ''}`.trim() ||
              data.user.email,
            email: data.user.email,
            role: data.user.role,
            token: data.accessToken,
            refreshToken: data.refreshToken,
          })
          window.location.reload()
        })
      } else {
        // Registration successful
        // The backend might ask for email verification, show message or switch to login
        setIsLogin(true)
        setErrorMsg(
          'Registration successful! Please log in (check email for verification).',
        )
      }
    } catch (error: any) {
      setErrorMsg(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleAuth = () => {
    const apiBase = import.meta.env.VITE_API_URL || ''
    window.location.href = `${apiBase}/api/auth/google`
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center font-satoshi">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.3 }}
            className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden z-10 mx-4"
          >
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 rounded-full text-muted-foreground hover:text-ink"
              aria-label="Close"
            >
              <X />
            </Button>

            {/* Header Content */}
            <div className="px-8 pt-10 pb-6 text-center bg-yellow-normal">
              <motion.img
                src="/logo-purple.png"
                alt="Peculiar Logo"
                className="w-16 h-16 mx-auto mb-4 object-contain"
                layoutId="logo"
              />
              <h2 className="text-2xl font-bold text-violet-normal">
                {isLogin ? 'Welcome Back' : 'Join Peculiar'}
              </h2>
              <p className="text-sm mt-2 opacity-80 text-violet-normal">
                {isLogin
                  ? 'Enter your credentials to access your account.'
                  : 'Create an account to start planning your perfect event.'}
              </p>
            </div>

            {/* Form Content */}
            <div className="px-8 py-6 bg-white">
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Registration Only Fields */}
                <AnimatePresence mode="popLayout">
                  {!isLogin && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex flex-col sm:flex-row gap-4"
                    >
                      <Input
                        icon={<User />}
                        name="firstName"
                        autoComplete="given-name"
                        aria-label="First Name"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="First Name"
                        required={!isLogin}
                        className="flex-1"
                      />
                      <Input
                        icon={<User />}
                        name="lastName"
                        autoComplete="family-name"
                        aria-label="Last Name"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Last Name"
                        required={!isLogin}
                        className="flex-1"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Shared Fields */}
                <Input
                  icon={<Mail />}
                  type="email"
                  name="email"
                  autoComplete="email"
                  aria-label="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                />

                <div className="flex flex-col items-end gap-2">
                  <Input
                    icon={<Lock />}
                    type="password"
                    name="password"
                    autoComplete={isLogin ? 'current-password' : 'new-password'}
                    aria-label="Password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    required
                  />
                  {isLogin && (
                    <Button variant="link" size="sm">
                      Forgot Password?
                    </Button>
                  )}
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-sm text-destructive bg-destructive/10 p-2 rounded-md font-medium"
                  >
                    {errorMsg}
                  </p>
                )}

                <Button type="submit" loading={loading} className="w-full mt-2">
                  {loading
                    ? 'Please wait...'
                    : isLogin
                      ? 'Sign In'
                      : 'Create Account'}
                </Button>
              </form>

              <div className="my-6 flex items-center">
                <div className="flex-1 border-t border-border"></div>
                <span className="px-4 text-xs text-muted-foreground uppercase tracking-wider">
                  Or continue with
                </span>
                <div className="flex-1 border-t border-border"></div>
              </div>

              <Button
                variant="neutral"
                icon={<Chrome />}
                iconPosition="left"
                onClick={handleGoogleAuth}
                className="w-full"
              >
                Google
              </Button>

              <div className="mt-8 text-center text-sm text-muted-foreground">
                {isLogin
                  ? "Don't have an account? "
                  : 'Already have an account? '}
                <Button
                  variant="link"
                  onClick={() => setIsLogin(!isLogin)}
                  className="font-bold"
                >
                  {isLogin ? 'Sign up' : 'Log in'}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

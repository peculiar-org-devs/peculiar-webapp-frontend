import { useState } from 'react'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import AuthCard from '../components/AuthCard'
import { storage } from '../../../lib/storage'

const API_BASE = 'https://peculiar-webapp-backend.onrender.com'

export default function Signup() {
  const navigate = useNavigate()
  const { mode } = useSearch({ from: '/signup' })
  const [isLogin, setIsLogin] = useState(mode === 'login')
  const [showVerification, setShowVerification] = useState(false)
  // Set after verifying the email, so the first sign-in goes to the role picker
  const [isNewAccount, setIsNewAccount] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [verificationCode, setVerificationCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')

    try {
      if (showVerification) {
        const res = await fetch(`${API_BASE}/api/auth/verify-email`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, token: verificationCode }),
        })

        const data = await res.json()

        if (!res.ok) throw new Error(data.message || 'Verification failed')

        setShowVerification(false)
        setIsNewAccount(true)
        setIsLogin(true)
        setErrorMsg('Email verified! Please sign in.')
        return
      }

      const endpoint = isLogin
        ? `${API_BASE}/api/auth/login`
        : `${API_BASE}/api/auth/register`
      const body = isLogin
        ? { email, password }
        : { email, password, firstName, lastName, phone: '+2340000000000' }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.message || 'Something went wrong')

      if (isLogin) {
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
        navigate({ to: isNewAccount ? '/choose-role' : '/' })
      } else {
        setShowVerification(true)
        setErrorMsg(
          'Account created! Check your email for a 6-digit verification code.',
        )
      }
    } catch (err: any) {
      setErrorMsg(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleResendCode() {
    setLoading(true)
    setErrorMsg('')

    try {
      const res = await fetch(`${API_BASE}/api/auth/resend-verification`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.message || 'Failed to resend code')

      setErrorMsg('Verification code resent! Check your email.')
    } catch (err: any) {
      setErrorMsg(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center bg-pastel-rose px-4 sm:px-6">
      {/* LOGO */}
      <div className="w-full max-w-5xl mx-auto mb-4 flex items-center gap-2 font-bold mt-6 sm:mt-10">
        <img src="/logo-purple.png" alt="peculiar logo" className="h-6" />
        <span className="text-violet-normal">Peculiar</span>
      </div>

      {/* MAIN */}
      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 mt-6 sm:mt-10 mb-10">
        {/* LEFT */}
        <div className="flex-1 flex flex-col items-center">
          <AuthCard>
            <h1 className="text-2xl sm:text-3xl font-bold text-center mb-2">
              {showVerification
                ? 'Verify Email'
                : isLogin
                  ? 'Welcome Back'
                  : 'Get Started'}
            </h1>
            <p className="text-center text-sm text-violet-light mb-6">
              {showVerification
                ? 'Enter the 6-digit code sent to your email.'
                : isLogin
                  ? 'Sign in to your account.'
                  : 'Turn your event dreams into a seamless reality.'}
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>
              {showVerification ? (
                <>
                  <Input
                    variant="onDark"
                    type="text"
                    placeholder="Enter 6-digit code"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    maxLength={6}
                  />
                  <Button
                    variant="linkOnDark"
                    onClick={handleResendCode}
                    disabled={loading}
                  >
                    Resend Code
                  </Button>
                </>
              ) : (
                <>
                  {!isLogin && (
                    <>
                      <Input
                        variant="onDark"
                        placeholder="First Name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                      />
                      <Input
                        variant="onDark"
                        placeholder="Last Name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                      />
                    </>
                  )}
                  <Input
                    variant="onDark"
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Input
                    variant="onDark"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </>
              )}

              {errorMsg && (
                <p
                  role="alert"
                  className="text-sm text-white bg-destructive p-2 rounded-lg"
                >
                  {errorMsg}
                </p>
              )}

              <Button
                type="submit"
                variant="light"
                loading={loading}
                className="w-full"
              >
                {loading
                  ? 'Please wait...'
                  : showVerification
                    ? 'Verify Email'
                    : isLogin
                      ? 'Sign In'
                      : 'Sign Up'}
              </Button>
            </form>

            <p className="text-center text-sm text-violet-light mt-6">
              {showVerification ? (
                <Button
                  variant="linkOnDark"
                  onClick={() => {
                    setShowVerification(false)
                    setIsLogin(false)
                    setErrorMsg('')
                  }}
                >
                  Back to Sign Up
                </Button>
              ) : (
                <>
                  {isLogin ? "Don't have an account? " : 'Have an account? '}
                  <Button
                    variant="linkOnDark"
                    onClick={() => {
                      setIsLogin(!isLogin)
                      setErrorMsg('')
                    }}
                  >
                    {isLogin ? 'Sign up' : 'Sign in'}
                  </Button>
                </>
              )}
            </p>
          </AuthCard>

          {/* Footer */}
          <div className="w-full max-w-md flex flex-col sm:flex-row justify-between items-center gap-2 mt-8 text-xs">
            <span className="text-ink/70">
              © {new Date().getFullYear()} Peculiar
            </span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex-1 hidden md:flex flex-col justify-center">
          <h2 className="text-3xl md:text-5xl font-semibold text-violet-normal mb-3">
            Don't wait, to Start
          </h2>
          <p className="text-violet-normal text-sm font-semibold mb-10 max-w-sm">
            Planning your event in a much <br /> easier way with Peculiar
          </p>
        </div>
      </div>
    </div>
  )
}

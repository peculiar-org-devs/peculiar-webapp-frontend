import { useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'

const API_BASE =
  import.meta.env.VITE_API_BASE_URL ||
  'https://peculiar-webapp-backend.onrender.com'

export default function WaitlistForm({
  onSuccess,
  redirectUrl,
}: {
  onSuccess?: () => void
  /** If set, a valid submit sends the user to this URL instead of calling the API (temporary Tally flow). */
  redirectUrl?: string
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    occupation: '',
    email: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      formData.occupation === 'Occupation' ||
      !formData.occupation
    ) {
      setError('Please fill in all fields')
      return
    }

    if (redirectUrl) {
      window.location.href = redirectUrl
      return
    }

    setLoading(true)
    setError('')

    try {
      const res = await fetch(`${API_BASE}/api/waitlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          occupation: formData.occupation,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || 'Failed to join waitlist')
      }

      setFormData({
        fullName: '',
        occupation: '',
        email: '',
      })
      onSuccess?.()
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full max-w-md mt-8 mb-40 space-y-4"
    >
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          variant="onDark"
          name="fullName"
          autoComplete="name"
          aria-label="Full Name"
          value={formData.fullName}
          onChange={(e) => handleInputChange('fullName', e.target.value)}
          placeholder="Full Name"
          className="sm:w-1/2"
        />
        <Select
          variant="onDark"
          name="occupation"
          aria-label="Occupation"
          value={formData.occupation}
          onChange={(e) => handleInputChange('occupation', e.target.value)}
          placeholder="Occupation"
          options={['Client', 'Vendor']}
          className="sm:w-1/2"
        />
      </div>

      <Input
        variant="onDark"
        type="email"
        name="email"
        autoComplete="email"
        aria-label="Email"
        value={formData.email}
        onChange={(e) => handleInputChange('email', e.target.value)}
        placeholder="Email Id"
      />

      {error && (
        <p
          role="alert"
          className="text-sm text-white bg-destructive p-2 rounded-lg"
        >
          {error}
        </p>
      )}

      <Button
        type="submit"
        variant="light"
        loading={loading}
        icon={<ArrowRight />}
        className="w-full mb-10"
      >
        {loading ? 'Joining...' : 'Join Waitlist'}
      </Button>
    </form>
  )
}

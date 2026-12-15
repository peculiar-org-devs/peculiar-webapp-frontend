import { useState, useEffect } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import {
  User,
  Mail,
  Phone,
  MapPin,
  Save,
  ArrowLeft,
  Camera,
} from 'lucide-react'
import { api } from '../../../lib/api'
import { storage } from '../../../lib/storage'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

interface UserProfile {
  id: string
  email: string
  firstName: string
  lastName: string
  phone: string
  location: string
  bio: string
  avatarUrl: string
}

export default function ProfileEdit() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [profile, setProfile] = useState<UserProfile>({
    id: '',
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    location: '',
    bio: '',
    avatarUrl: '',
  })

  useEffect(() => {
    api
      .get<UserProfile>('/users/profile')
      .then(setProfile)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setProfile({ ...profile, [e.target.name]: e.target.value })
    setErrorMsg('')
    setSuccessMsg('')
  }

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('File size must be less than 5MB')
      return
    }

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/users/profile/avatar', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${storage.getUser()?.token}`,
        },
        body: formData,
      })

      if (!response.ok) throw new Error('Upload failed')

      const data = await response.json()
      setProfile({ ...profile, avatarUrl: data.avatarUrl })
      setSuccessMsg('Avatar updated!')
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to upload avatar')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setErrorMsg('')
    setSuccessMsg('')

    try {
      await api.put('/users/profile', {
        firstName: profile.firstName,
        lastName: profile.lastName,
        phone: profile.phone,
        location: profile.location,
        bio: profile.bio,
      })

      const user = storage.getUser()
      if (user) {
        storage.setUser({
          ...user,
          name: `${profile.firstName} ${profile.lastName}`.trim() || user.email,
        })
      }

      setSuccessMsg('Profile updated successfully!')
      setTimeout(() => navigate({ to: '/' }), 1500)
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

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

  return (
    <div className="min-h-screen bg-surface font-satoshi">
      <div className="py-10 px-6 bg-yellow-normal">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate({ to: '/' })}
            aria-label="Back"
            className="text-violet-normal hover:bg-white/50"
          >
            <ArrowLeft />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-violet-normal">
              Edit Profile
            </h1>
            <p className="text-sm opacity-70 mt-1 text-violet-normal">
              Update your account information.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-sm p-6 space-y-6"
        >
          {/* Avatar */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center bg-violet-normal text-white text-3xl font-bold"
                style={{
                  backgroundImage: profile.avatarUrl
                    ? `url(${profile.avatarUrl})`
                    : 'none',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                {!profile.avatarUrl &&
                  (profile.firstName?.[0] || profile.email?.[0] || 'U')}
              </div>
              <label
                htmlFor="avatar-upload"
                className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-md cursor-pointer hover:bg-surface transition-colors"
              >
                <Camera className="text-violet-normal" size={16} />
              </label>
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Click camera icon to upload (max 5MB)
            </p>
          </div>

          {/* First Name */}
          <Input
            icon={<User />}
            name="firstName"
            value={profile.firstName}
            onChange={handleChange}
            placeholder="First Name"
          />

          {/* Last Name */}
          <Input
            icon={<User />}
            name="lastName"
            value={profile.lastName}
            onChange={handleChange}
            placeholder="Last Name"
          />

          {/* Email (read-only) */}
          <Input
            icon={<Mail />}
            value={profile.email}
            placeholder="Email"
            disabled
          />

          {/* Phone */}
          <Input
            icon={<Phone />}
            name="phone"
            value={profile.phone}
            onChange={handleChange}
            placeholder="Phone Number"
          />

          {/* Location */}
          <Input
            icon={<MapPin />}
            name="location"
            value={profile.location}
            onChange={handleChange}
            placeholder="Location (City, State)"
          />

          {/* Bio */}
          <Textarea
            name="bio"
            value={profile.bio}
            onChange={handleChange}
            rows={4}
            placeholder="Bio (optional)"
          />

          {/* Messages */}
          {errorMsg && (
            <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg">
              {errorMsg}
            </p>
          )}
          {successMsg && (
            <p className="text-sm text-success bg-success/10 p-3 rounded-lg">
              {successMsg}
            </p>
          )}

          {/* Submit */}
          <Button
            type="submit"
            loading={saving}
            icon={<Save />}
            iconPosition="left"
            className="w-full"
          >
            Save Changes
          </Button>
        </form>
      </div>
    </div>
  )
}

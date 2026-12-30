import { useCallback, useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { ArrowRight, CheckCircle, CircleCheckBig } from 'lucide-react'
import { api } from '@/lib/api'
import { storage } from '@/lib/storage'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import OnboardingCard from '@/features/onboarding/components/OnboardingCard'
import {
  CameraIcon,
  ClockIcon,
  MapLocationIcon,
} from '@/features/onboarding/components/OnboardingIcons'
import { MarketStallIcon } from '@/features/onboarding/components/RoleIcons'

interface ServiceCategory {
  id: string
  name: string
}

const DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

const STEPS = [
  { id: 'business', title: 'What’s your Business?' },
  { id: 'hours', title: 'What’s your Opening Days?' },
  { id: 'address', title: 'What’s your address?' },
  { id: 'photo', title: 'How do you look like?' },
] as const

const MAX_PHOTO_BYTES = 5 * 1024 * 1024

async function uploadAvatar(file: File) {
  const body = new FormData()
  body.append('file', file)
  // Not using api.post: it always sends JSON
  const res = await fetch('/api/users/profile/avatar', {
    method: 'POST',
    headers: { Authorization: `Bearer ${storage.getUser()?.token}` },
    body,
  })
  if (!res.ok) throw new Error('We couldn’t upload your picture')
}

/** Vendor onboarding wizard — Figma wireframes 10, 11, 8 and 12 (893:1005, 893:1031, 847:794, 924:574). */
export default function VendorOnboarding() {
  const navigate = useNavigate()
  const [stepIndex, setStepIndex] = useState(0)
  const [categories, setCategories] = useState<ServiceCategory[]>([])
  const [categoriesFailed, setCategoriesFailed] = useState(false)
  const [saving, setSaving] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    categoryId: '',
    businessName: '',
    basePrice: '',
    bio: '',
    openTime: '',
    closeTime: '',
    address: '',
  })
  const [openDays, setOpenDays] = useState(DAYS.slice(0, 6))
  const [photo, setPhoto] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState('')

  const loadCategories = useCallback(() => {
    setCategoriesFailed(false)
    api
      .get<ServiceCategory[]>('/vendors/categories')
      .then(setCategories)
      .catch(() => setCategoriesFailed(true))
  }, [])

  useEffect(loadCategories, [loadCategories])

  useEffect(() => {
    if (!photo) return
    const url = URL.createObjectURL(photo)
    setPhotoPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [photo])

  const step = STEPS[stepIndex]
  const isLastStep = stepIndex === STEPS.length - 1
  const canContinue = {
    business: !!form.categoryId && !!form.businessName.trim(),
    hours: openDays.length > 0 && !!form.openTime && !!form.closeTime,
    address: !!form.address.trim(),
    photo: true, // the picture is optional
  }[step.id]

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function toggleDay(day: string) {
    setOpenDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    )
  }

  function handlePhotoChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please choose an image file')
    } else if (file.size > MAX_PHOTO_BYTES) {
      setErrorMsg('File size must be less than 5MB')
    } else {
      setErrorMsg('')
      setPhoto(file)
    }
  }

  function goBack() {
    setErrorMsg('')
    setStepIndex((i) => i - 1)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!canContinue || saving) return
    setErrorMsg('')
    if (!isLastStep) {
      setStepIndex((i) => i + 1)
      return
    }

    setSaving(true)
    try {
      // The vendor goes last: it can only be created once, so if something
      // before it fails the user can safely try again.
      await api.put('/users/profile', { location: form.address.trim() })
      if (photo) await uploadAvatar(photo)
      // TODO: send openDays, openTime and closeTime once the backend has fields
      // for them (today POST /vendors rejects unknown properties).
      await api.post('/vendors', {
        businessName: form.businessName.trim(),
        bio: form.bio.trim() || undefined,
        categoryId: form.categoryId,
        basePrice: parseFloat(form.basePrice) || 0,
      })
      setSuccess(true)
    } catch (err) {
      // A SyntaxError means the response wasn't JSON (e.g. the backend is down)
      setErrorMsg(
        err instanceof Error && !(err instanceof SyntaxError)
          ? err.message
          : 'Something went wrong. Please try again.',
      )
    } finally {
      setSaving(false)
    }
  }

  if (success) {
    return (
      <OnboardingCard title="You’re In!">
        <div className="mt-8 flex flex-col items-center gap-8 text-center">
          <CheckCircle
            aria-hidden="true"
            className="size-16 text-violet-normal"
          />
          <p className="max-w-md text-muted-foreground">
            Your vendor profile has been created. You can now manage your
            portfolio and start receiving bookings.
          </p>
          <Button
            size="lg"
            icon={<ArrowRight />}
            onClick={() => navigate({ to: '/vendor/dashboard' })}
            className="w-full max-w-86"
          >
            Go to Dashboard
          </Button>
        </div>
      </OnboardingCard>
    )
  }

  return (
    <OnboardingCard title={step.title}>
      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-10 flex max-w-3xl flex-col gap-10 md:mt-16 md:gap-16"
      >
        {step.id === 'business' && (
          <div className="flex flex-col gap-4">
            <Select
              size="lg"
              icon={<MarketStallIcon className="text-violet-normal" />}
              name="categoryId"
              aria-label="Business type"
              value={form.categoryId}
              onChange={handleChange}
              placeholder="Select your business type"
              options={categories.map(({ id, name }) => ({
                value: id,
                label: name,
              }))}
              required
            />
            {categoriesFailed && (
              <p role="alert" className="text-sm text-destructive">
                We couldn’t load the business types.{' '}
                <Button variant="link" onClick={loadCategories}>
                  Try again
                </Button>
              </p>
            )}
            <Input
              size="lg"
              name="businessName"
              aria-label="Business name"
              value={form.businessName}
              onChange={handleChange}
              placeholder="Business name"
              required
            />
            <Input
              size="lg"
              name="basePrice"
              type="number"
              min="0"
              aria-label="Starting price in naira (optional)"
              value={form.basePrice}
              onChange={handleChange}
              placeholder="Starting price ₦ (optional)"
            />
            <Textarea
              name="bio"
              aria-label="About your business (optional)"
              value={form.bio}
              onChange={handleChange}
              placeholder="Tell clients about your business (optional)"
              className="px-5 text-base"
            />
          </div>
        )}

        {step.id === 'hours' && (
          <div className="flex flex-col gap-10">
            <fieldset className="flex flex-col gap-2">
              <legend className="sr-only">Opening days</legend>
              {DAYS.map((day) => (
                <label
                  key={day}
                  className="-mx-3 flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-lg font-medium text-ink/70 transition-colors duration-200 hover:bg-violet-light has-focus-visible:ring-3 has-focus-visible:ring-violet-normal/30 md:text-2xl"
                >
                  {day}
                  <input
                    type="checkbox"
                    checked={openDays.includes(day)}
                    onChange={() => toggleDay(day)}
                    className="sr-only"
                  />
                  {openDays.includes(day) ? (
                    <CircleCheckBig
                      aria-hidden="true"
                      strokeWidth={2.4}
                      className="size-7.5 text-violet-normal"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="size-7.5 rounded-full border border-violet-normal"
                    />
                  )}
                </label>
              ))}
            </fieldset>

            <div className="flex flex-col gap-6">
              <h2 className="flex items-center gap-2 text-2xl text-ink md:text-3xl">
                <ClockIcon className="size-8 -scale-x-100 md:size-10" />
                Active hours
              </h2>
              <div className="grid grid-cols-2 gap-4 md:gap-8">
                <Field label="Open">
                  <Input
                    size="lg"
                    type="time"
                    name="openTime"
                    value={form.openTime}
                    onChange={handleChange}
                    required
                  />
                </Field>
                <Field label="Close">
                  <Input
                    size="lg"
                    type="time"
                    name="closeTime"
                    value={form.closeTime}
                    onChange={handleChange}
                    required
                  />
                </Field>
              </div>
            </div>
          </div>
        )}

        {step.id === 'address' && (
          <Input
            size="lg"
            icon={<MapLocationIcon className="text-violet-normal" />}
            name="address"
            aria-label="Address"
            autoComplete="street-address"
            value={form.address}
            onChange={handleChange}
            placeholder="Type your address here"
            required
          />
        )}

        {step.id === 'photo' && (
          <label className="group mx-auto flex cursor-pointer flex-col items-center gap-8 text-lg text-ink md:text-2xl">
            <span className="flex size-52 items-center justify-center overflow-hidden rounded-full border border-border bg-surface-muted transition-colors duration-200 group-hover:border-violet-normal group-has-focus-visible:ring-3 group-has-focus-visible:ring-violet-normal/30 md:size-75">
              {photoPreview ? (
                <img
                  src={photoPreview}
                  alt="Your profile picture"
                  className="size-full object-cover"
                />
              ) : (
                <CameraIcon className="size-14 text-ink/70 md:size-19" />
              )}
            </span>
            {photo ? 'Change Profile Picture' : 'Upload Profile Picture'}
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="sr-only"
            />
          </label>
        )}

        <div className="flex flex-col items-center gap-3">
          {errorMsg && (
            <p role="alert" className="text-center text-sm text-destructive">
              {errorMsg}
            </p>
          )}
          <Button
            type="submit"
            size="lg"
            icon={<ArrowRight />}
            loading={saving}
            disabled={!canContinue}
            className="w-full max-w-86"
          >
            Continue
          </Button>
          {stepIndex > 0 && (
            <Button variant="ghost" onClick={goBack} disabled={saving}>
              Back
            </Button>
          )}
        </div>
      </form>
    </OnboardingCard>
  )
}

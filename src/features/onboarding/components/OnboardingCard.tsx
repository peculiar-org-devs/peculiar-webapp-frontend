import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

/** Page + white card with a centered title, shared by every onboarding screen (Figma wireframes 7-12). */
export default function OnboardingCard({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const previousTitle = useRef(title)

  // Moving to another step replaces the content, so take keyboard and screen reader users to its title
  useEffect(() => {
    if (previousTitle.current === title) return
    previousTitle.current = title
    headingRef.current?.focus()
  }, [title])

  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-4 py-10 md:px-20 md:py-16">
      <div className="w-full max-w-5xl rounded-3xl bg-white px-6 py-10 shadow-[0_2px_40px_0] shadow-violet-normal/10 md:px-16 md:py-14">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-center text-3xl font-bold text-violet-normal outline-none md:text-5xl"
        >
          {title}
        </h1>
        {children}
      </div>
    </main>
  )
}

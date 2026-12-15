import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

/** "You're on the waitlist" success popup — Figma "PopUp" (Waitlist Page). */
export default function WaitlistModal({ onClose }: { onClose: () => void }) {
  const [isCopied, setIsCopied] = useState(false)
  // TODO: real referral link and waitlist position should come from the API response
  const referralLink = 'https://getswypd.com'

  // Close with Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(referralLink)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy to clipboard:', error)
    }
  }

  return (
    // Backdrop: dims the page; clicking outside the card closes it
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 px-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="waitlist-modal-title"
        className="relative w-full max-w-[332px] rounded-xl bg-white p-6 text-left animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <Button
          variant="ghost"
          size="iconSm"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-2 right-2 text-muted-foreground hover:text-ink"
        >
          <X aria-hidden="true" />
        </Button>

        <h2
          id="waitlist-modal-title"
          className="text-lg font-bold leading-tight text-ink pr-4"
        >
          Thanks! You are number 601 on the waitlist
        </h2>

        <p className="mt-4 text-sm leading-snug text-ink/80">
          Your place is saved. We’ll reach out when access begins.
        </p>

        {/* 2x image (404×244) shown at 202px wide so it stays sharp on retina screens */}
        <img src="/cartoons.png" alt="" className="mx-auto mt-8 w-[202px]" />

        <p className="mt-10 text-sm text-muted-foreground">
          Invite and Earn Rewards :
        </p>

        <div className="relative mt-3 flex items-center justify-between rounded-lg bg-violet-normal pl-3 pr-1.5 py-1.5 text-white">
          <span className="text-sm">{referralLink}</span>
          <Button
            variant="ghost"
            size="iconSm"
            onClick={handleCopyToClipboard}
            aria-label={isCopied ? 'Copied!' : 'Copy link'}
            title={isCopied ? 'Copied!' : 'Copy link'}
            className="hover:bg-white/15 active:bg-white/25"
          >
            <img src="/copy.png" alt="" />
          </Button>

          {isCopied && (
            <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-violet-normal animate-in fade-in zoom-in duration-200">
              <span className="font-medium text-white">Copied!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

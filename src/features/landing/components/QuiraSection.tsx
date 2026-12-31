import type { ReactNode } from 'react'
import {
  AppWindow,
  ArrowUp,
  Compass,
  Lightbulb,
  Mic,
  Paperclip,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const MENU = [
  { label: 'New chat', icon: AppWindow },
  { label: 'Discover Vendor', icon: Compass },
  { label: 'Insight', icon: Lightbulb },
]

function UserMessage({ children }: { children: ReactNode }) {
  return (
    <p className="ml-auto w-fit max-w-[85%] rounded-lg bg-violet-light p-2.5">
      {children}
    </p>
  )
}

function QuiraMessage({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <span className="flex size-[30px] shrink-0 items-center justify-center rounded-full border border-violet-light">
        <img src="/landing/quira.webp" alt="" className="size-4" />
      </span>
      <div>{children}</div>
    </div>
  )
}

/** Picture of the assistant, not a working chat. */
function ChatPreview() {
  return (
    <div
      role="img"
      aria-label="Example chat: Quira finds 12 verified vendors for a 200-person wedding in Lagos with a ₦3m budget"
      className="w-full max-w-[925px] shrink-0 rounded-[20px] bg-surface p-4 text-sm shadow-xl sm:p-6 xl:h-[633px] xl:w-[925px]"
    >
      <div aria-hidden="true" className="flex h-full gap-10">
        <div className="hidden w-[180px] shrink-0 flex-col border-r border-violet-light-active pr-4 text-base md:flex">
          <p className="flex items-center gap-2 font-bold text-quira">
            <img src="/landing/quira.webp" alt="" className="size-7" />
            QUIRA
          </p>
          <ul className="mt-6 flex flex-col gap-4">
            {MENU.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="flex items-center gap-2.5 whitespace-nowrap"
              >
                <Icon className="size-5 shrink-0" strokeWidth={1.25} />
                {label}
              </li>
            ))}
          </ul>
          <div className="mt-16 border-t border-violet-light-active pt-4 xl:mt-24">
            <p className="text-ink-muted">Recent</p>
            <p className="mt-2 pl-2">• Wedding plan</p>
          </div>
          <div className="mt-auto flex items-center gap-2 pt-8">
            <img
              src="/landing/quira-user.webp"
              alt=""
              className="size-10 rounded-full"
            />
            <span className="min-w-0">
              Frank Wells
              <span className="block truncate text-xs text-ink-muted">
                p***@gmail.com
              </span>
            </span>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-8 xl:pr-12">
          <p className="-mb-4 text-xs text-ink-muted">Example conversation</p>
          <UserMessage>
            I&apos;m planning a 200-person wedding in Lagos with a ₦3m budget.
          </UserMessage>
          <QuiraMessage>
            <p>Good one!</p>
            <p>
              I&apos;ve found 12 verified vendors that fit your event. Want me
              to narrow them down by photography, catering or décor?
            </p>
          </QuiraMessage>
          <UserMessage>Yes, I only need photography and a caterer</UserMessage>
          <QuiraMessage>
            <p>Okay, so here is the list of available vendors with details</p>
            <p className="mt-4 font-medium">Photographer</p>
            <p className="font-bold">...</p>
          </QuiraMessage>
          <div className="mt-auto rounded-[20px] bg-white p-4 shadow-md">
            <p className="text-xs text-ink-muted">
              Plan your event with Quira...
            </p>
            <div className="mt-6 flex items-center gap-4">
              <span className="mr-auto rounded-full bg-white p-2 shadow-md">
                <Paperclip className="size-4" />
              </span>
              <span className="rounded-full bg-white p-2 shadow-md">
                <Mic className="size-4" />
              </span>
              <span className="rounded-full bg-primary-400 p-2 text-white">
                <ArrowUp className="size-4" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function QuiraSection() {
  return (
    <section className="overflow-hidden bg-yellow-light px-4 py-16 sm:px-8 lg:pb-24">
      <div className="mx-auto max-w-[838px] text-center">
        <h2 className="text-3xl font-bold lg:text-[40px] lg:leading-tight">
          Not sure where to start?
        </h2>
        <p className="mt-2 text-lg text-ink-muted lg:text-2xl">
          Tell Quira what you&apos;re planning, your budget and where
          you&apos;re hosting it. We&apos;ll help you find the right vendors.
        </p>
      </div>

      {/* From xl up both panels run off the sides of the page, as in Figma */}
      <div className="relative mt-12 flex flex-col items-center gap-10 xl:mt-28 xl:block xl:h-[763px]">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-0 hidden h-full w-[588px] -translate-x-[808px] items-center justify-center rounded-[30px] border border-violet-light bg-surface xl:flex"
        >
          <span className="flex size-[300px] items-center justify-center rounded-full border border-violet-light">
            <img src="/landing/quira.webp" alt="" className="size-[85px]" />
          </span>
        </div>
        <div className="flex w-full justify-center xl:absolute xl:left-1/2 xl:top-0 xl:w-auto xl:-translate-x-[117px]">
          <ChatPreview />
        </div>
        {/* TODO: enable when the Quira screen (Figma 984:109) and its API exist */}
        <Button
          variant="accent"
          size="xl"
          disabled
          className="w-72 rounded-full font-bold shadow-md xl:absolute xl:bottom-0 xl:left-1/2 xl:translate-x-[3px]"
        >
          Ask Quira (coming soon)
        </Button>
      </div>
    </section>
  )
}

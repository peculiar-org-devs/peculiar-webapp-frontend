import TextRibbon from '@/components/decor/TextRibbon'

// Same destination as the waitlist form while signups go through Tally
// (temporary until the backend/database is back online).
const WAITLIST_URL = 'https://tally.so/r/68OZkJ'

/**
 * Ribbon strands traced from the Figma frame (234:473), in a 1715×625 box
 * (the size of the purple block in the design).
 */
const STRANDS = [
  // Left edge, going off the bottom
  'M -60 330 C 20 430 90 540 170 680',
  // Arch from the bottom, over the top and diagonally down behind the button
  'M 395 720 C 380 490 360 360 400 280 C 440 200 520 185 610 205 C 740 235 890 325 1010 400 C 1080 445 1150 540 1230 720',
  // Right: up from the bottom, a loop, then up and off the top edge
  'M 1515 720 C 1565 545 1600 445 1608 370 C 1615 295 1585 227 1515 213 C 1440 199 1385 255 1400 320 C 1418 385 1500 410 1580 377 C 1660 345 1702 285 1692 205 C 1682 115 1650 35 1662 -95',
]

/** "Get Early Access" call to action — bottom of Figma frame 234:473. */
export default function EarlyAccessSection() {
  return (
    // Bottom padding grows with the viewport width because the clouds image does (1440×305):
    // the bottom half is clipped, ~11vw of clouds stay inside the section, so the content always sits above them.
    <section className="relative bg-violet-normal rounded-t-3xl overflow-hidden px-6 pt-28 pb-[calc(11vw+4rem)] text-center">
      {/* Hidden on small screens, where it would cross the text */}
      <TextRibbon
        strands={STRANDS}
        viewBox="0 0 1715 625"
        preserveAspectRatio="xMidYMin slice"
        bandClassName="stroke-white/35"
        textClassName="fill-violet-normal/75"
        className="hidden sm:block"
      />
      <div className="relative z-10 max-w-md mx-auto">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">Get Early Access</h2>
        {/* TODO: subtitle copy is lorem ipsum in Figma */}
        <p className="mt-4 text-sm text-white/85">
          Be the first to plan your event with Peculiar. Join the waitlist and we'll let you know when we launch.
        </p>
        <a
          href={WAITLIST_URL}
          className="mt-10 inline-flex items-center gap-2 bg-black text-white px-4 py-3 rounded-lg text-sm hover:opacity-90 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Join Waitlist
          <span aria-hidden="true">→</span>
        </a>
      </div>
      <img
        src="/clouds.png"
        alt=""
        className="absolute left-0 bottom-0 w-full pointer-events-none z-20 translate-y-1/2"
      />
    </section>
  )
}

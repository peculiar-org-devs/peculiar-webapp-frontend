const ITEMS = Array.from({ length: 10 })

function TickerSet({ prefix }: { prefix: string }) {
  return (
    <>
      {ITEMS.map((_, index) => (
        <div key={`${prefix}-${index}`} className="flex items-center gap-2 ml-10 shrink-0">
          <span className="flex items-center gap-2">
            COMING SOON <img src="/sparkles.png" alt="" className="w-4 h-4" />
          </span>
        </div>
      ))}
    </>
  )
}

/** Black "COMING SOON" marquee shown above the navbar on public pages. */
export default function ComingSoonTicker() {
  return (
    <div className="bg-black text-white text-xs py-2 overflow-hidden whitespace-nowrap">
      {/* Two identical sets so the loop is seamless */}
      <div className="flex animate-marquee w-max">
        <TickerSet prefix="a" />
        <TickerSet prefix="b" />
      </div>
    </div>
  )
}

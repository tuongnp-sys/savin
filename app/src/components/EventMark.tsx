type Tone = "in" | "out" | "pay" | "end" | "roll" | "warn"

function toneOf(event: string): Tone {
  if (event === "open" || event === "deposit") return "in"
  if (event === "withdraw" || event === "withdraw-partial" || event === "withdraw-all" || event === "close") return "out"
  if (event === "prepaid" || event === "pay-month" || event === "pay-quarter") return "pay"
  if (event === "rollover-compound" || event === "rollover-principal") return "roll"
  if (event === "clawback" || event === "early-settle") return "warn"
  return "end"
}

export function EventMark({ event }: { event: string }) {
  const tone = toneOf(event)
  return (
    <span className={`event-mark is-${tone}`} aria-hidden="true">
      <svg viewBox="0 0 16 16" width="12" height="12">
        {tone === "in" && <path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}
        {tone === "out" && <path d="M3 8h10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}
        {tone === "pay" && <circle cx="8" cy="8" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" />}
        {tone === "end" && <path d="M4 3v10M4 4h7l-1.4 2.2L11 8.4H4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />}
        {tone === "roll" && <path d="M12 6.2A4.4 4.4 0 1 0 12.4 10M12 3.6v3h-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />}
        {tone === "warn" && <path d="M8 3.2 13.2 13H2.8L8 3.2ZM8 7v3.2M8 11.6v.2" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
    </span>
  )
}

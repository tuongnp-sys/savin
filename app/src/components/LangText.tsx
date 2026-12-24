import { useLocale } from "../lib/locale"
import type { Pair } from "../lib/copy"

export function CopyText({ pair, stack = false }: { pair: Pair; stack?: boolean }) {
  const { mode } = useLocale()
  if (mode === "en") return <>{pair.en}</>
  if (mode === "vi" || pair.vi === pair.en) return <>{pair.vi}</>
  if (!stack) {
    return (
      <>
        {pair.vi} <span className="copy-en">· {pair.en}</span>
      </>
    )
  }
  return (
    <span className="pair">
      <span className="pair-vi">{pair.vi}</span>
      <span className="pair-en">{pair.en}</span>
    </span>
  )
}

export function pairText(pair: Pair, mode: "vi" | "en" | "bi") {
  if (mode === "en") return pair.en
  if (mode === "vi") return pair.vi
  return `${pair.vi} · ${pair.en}`
}

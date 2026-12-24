import { copy } from "../lib/copy"
import { useLocale, type ViewMode } from "../lib/locale"

const modes: { id: ViewMode; label: string; name: string }[] = [
  { id: "vi", label: "VI", name: copy.modeVi.vi },
  { id: "en", label: "EN", name: copy.modeEn.en },
  { id: "bi", label: "VI–EN", name: `${copy.modeBi.vi} / ${copy.modeBi.en}` },
]

export function ViewModeSwitch() {
  const { mode, setMode } = useLocale()
  return (
    <div className="lang-switch" role="group" aria-label={`${copy.modeBi.vi} / ${copy.modeBi.en}`}>
      {modes.map((item) => (
        <button
          key={item.id}
          type="button"
          className={mode === item.id ? "is-on" : undefined}
          aria-pressed={mode === item.id}
          aria-label={item.name}
          onClick={() => setMode(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

export type ViewMode = "vi" | "en" | "bi"

const STORAGE_KEY = "savin.viewMode"

type LocaleValue = {
  mode: ViewMode
  setMode: (mode: ViewMode) => void
}

const LocaleContext = createContext<LocaleValue | null>(null)

function readMode(): ViewMode {
  if (typeof localStorage === "undefined") return "vi"
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === "en" || stored === "bi" || stored === "vi") return stored
  return "vi"
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ViewMode>(readMode)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, mode)
    document.documentElement.lang = mode === "en" ? "en" : "vi"
    document.title = mode === "en" ? "Savin — Sample bank" : "Savin — Ngân hàng mẫu"
  }, [mode])

  const value = useMemo(() => ({ mode, setMode: setModeState }), [mode])
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const value = useContext(LocaleContext)
  if (!value) throw new Error("useLocale outside LocaleProvider")
  return value
}

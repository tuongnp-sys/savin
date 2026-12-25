import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { api } from "./api"

export type AccountUser = { id: string; email: string; role: "admin" | "user"; learnAccess: boolean }

type AccountValue = {
  user: AccountUser | null
  ready: boolean
  refresh: () => Promise<void>
  signIn: (email: string, password: string) => Promise<string | null>
  register: (email: string, password: string) => Promise<string | null>
  signOut: () => Promise<void>
}

const AccountContext = createContext<AccountValue | null>(null)

function asUser(value: unknown): AccountUser | null {
  if (!value || typeof value !== "object") return null
  const row = value as AccountUser
  if (!row.id || !row.email) return null
  return {
    id: row.id,
    email: row.email,
    role: row.role === "admin" ? "admin" : "user",
    learnAccess: row.role === "admin" || row.learnAccess === true,
  }
}

export function AccountProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AccountUser | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancel = false
    void api("/api/auth/me").then((result) => {
      if (cancel) return
      setUser(asUser(result.data.user))
      setReady(true)
    })
    return () => {
      cancel = true
    }
  }, [])

  async function refresh() {
    const result = await api("/api/auth/me")
    setUser(asUser(result.data.user))
    setReady(true)
  }

  const value: AccountValue = {
    user,
    ready,
    refresh,
    async signIn(email, password) {
      const result = await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      })
      const session = asUser(result.data.user)
      if (!result.ok || !session) return typeof result.data.error === "string" ? result.data.error : "invalid"
      setUser(session)
      return null
    },
    async register(email, password) {
      const result = await api("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      })
      const session = asUser(result.data.user)
      if (!result.ok || !session) return typeof result.data.error === "string" ? result.data.error : "invalid"
      setUser(session)
      return null
    },
    async signOut() {
      await api("/api/auth/logout", { method: "POST" })
      setUser(null)
    },
  }

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>
}

export function useAccount() {
  const value = useContext(AccountContext)
  if (!value) throw new Error("useAccount outside AccountProvider")
  return value
}

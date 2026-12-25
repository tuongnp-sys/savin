import { useEffect, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { copy } from "../lib/copy"
import { useAccount } from "../lib/account"
import { CopyText } from "./LangText"

export function AccountMenu() {
  const { user, signOut } = useAccount()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function onPointer(event: MouseEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  if (!user) {
    return (
      <Link to="/dang-nhap" className="avatar-link" aria-label={copy.login.vi}>
        <span className="avatar-button" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="22" height="22">
            <circle cx="32" cy="24" r="10" fill="#1c4a3a" />
            <path d="M14 52c3.2-10 10.2-15 18-15s14.8 5 18 15" fill="#1c4a3a" />
          </svg>
        </span>
      </Link>
    )
  }

  const initial = user.email.slice(0, 1).toUpperCase()

  return (
    <div className="account" ref={root}>
      <button
        type="button"
        className="avatar-button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={copy.accountMenu.vi}
        onClick={() => setOpen((value) => !value)}
      >
        {initial}
      </button>
      {open && (
        <div className="account-pop" role="menu">
          <strong className="account-email">{user.email}</strong>
          {user.learnAccess && (
            <Link to="/hoc" role="menuitem" onClick={() => setOpen(false)}>
              <CopyText pair={copy.learnNav} />
            </Link>
          )}
          {user.role === "admin" && (
            <Link to="/quan-tri" role="menuitem" onClick={() => setOpen(false)}>
              <CopyText pair={copy.adminPage} />
            </Link>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false)
              void signOut().then(() => navigate("/dang-nhap"))
            }}
          >
            <CopyText pair={copy.switchAccount} />
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false)
              void signOut().then(() => navigate("/dang-nhap"))
            }}
          >
            <CopyText pair={copy.logout} />
          </button>
        </div>
      )}
    </div>
  )
}

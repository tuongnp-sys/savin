import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { CopyText } from "../components/LangText"
import { api } from "../lib/api"
import { useAccount } from "../lib/account"
import { copy, type Pair } from "../lib/copy"
import { withNext } from "../lib/next"

const statusCopy: Record<string, Pair> = {
  open: copy.learnInviteOpen,
  used: copy.learnInviteUsed,
  expired: copy.learnInviteExpired,
  revoked: copy.learnInviteRevoked,
  invalid: copy.learnInviteInvalid,
}

export function LearnInvitePage() {
  const { token } = useParams()
  const { user, ready, refresh } = useAccount()
  const navigate = useNavigate()
  const [status, setStatus] = useState<string | null>(null)
  const [label, setLabel] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const next = `/hoc/moi/${token ?? ""}`

  useEffect(() => {
    if (!token) return
    void api(`/api/learn/invite?token=${encodeURIComponent(token)}`).then((result) => {
      setStatus(typeof result.data.status === "string" ? result.data.status : "invalid")
      setLabel(typeof result.data.label === "string" ? result.data.label : "")
    })
  }, [token])

  async function accept() {
    if (!token) return
    setBusy(true)
    const result = await api("/api/learn/redeem", { method: "POST", body: JSON.stringify({ token }) })
    setBusy(false)
    if (!result.ok) {
      setError(typeof result.data.error === "string" ? result.data.error : "invalid")
      return
    }
    await refresh()
    navigate("/hoc")
  }

  if (!ready) return <div className="page" />

  return (
    <div className="page sheet auth-sheet">
      <h1>
        <CopyText pair={copy.learnInviteTitle} stack />
      </h1>
      {label && <p>{label}</p>}
      <p>
        <CopyText pair={copy.learnInviteLead} stack />
      </p>
      {status && (
        <p>
          <CopyText pair={statusCopy[status] ?? copy.learnInviteInvalid} />
        </p>
      )}
      {error && (
        <p className="form-error">
          <CopyText pair={statusCopy[error] ?? copy.learnInviteInvalid} />
        </p>
      )}
      {!user && (
        <p className="auth-switch">
          <Link to={withNext("/dang-nhap", next)}>
            <CopyText pair={copy.login} />
          </Link>
          {" · "}
          <Link to={withNext("/dang-ky", next)}>
            <CopyText pair={copy.register} />
          </Link>
        </p>
      )}
      {user && status === "open" && (
        <button type="button" onClick={() => void accept()} disabled={busy}>
          <CopyText pair={copy.learnAccept} />
        </button>
      )}
      {user?.learnAccess && (
        <p>
          <Link to="/hoc">
            <CopyText pair={copy.learnNav} />
          </Link>
        </p>
      )}
    </div>
  )
}

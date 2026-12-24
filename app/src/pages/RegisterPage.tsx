import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { AuthAvatar } from "../components/AuthAvatar"
import { CopyText } from "../components/LangText"
import { copy } from "../lib/copy"
import { useAccount } from "../lib/account"
import { useLocale } from "../lib/locale"

export function RegisterPage() {
  const { register } = useAccount()
  const { mode } = useLocale()
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<"invalid" | "exists" | null>(null)
  const [pending, setPending] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    setPending(true)
    setError(null)
    const code = await register(email, password)
    setPending(false)
    if (code) {
      setError(code === "exists" ? "exists" : "invalid")
      return
    }
    navigate("/")
  }

  const message = error === "exists" ? copy.exists : copy.badRegister

  return (
    <div className="page sheet auth-sheet">
      <AuthAvatar label={copy.register.vi} />
      <h1>
        <CopyText pair={copy.register} stack />
      </h1>
      <p className="auth-lead">
        <CopyText pair={copy.registerLead} stack />
      </p>
      <form className="account-form" onSubmit={(event) => void submit(event)}>
        <label>
          <CopyText pair={copy.email} />
          <input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label>
          <CopyText pair={copy.password} />
          <input
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={8}
          />
        </label>
        {error && <p className="form-error">{mode === "en" ? message.en : mode === "vi" ? message.vi : `${message.vi} · ${message.en}`}</p>}
        <button type="submit" disabled={pending}>
          <CopyText pair={copy.register} />
        </button>
      </form>
      <p className="auth-switch">
        <Link to="/dang-nhap">
          <CopyText pair={copy.login} />
        </Link>
      </p>
    </div>
  )
}

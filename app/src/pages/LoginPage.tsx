import { useState, type FormEvent } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { safeNext, withNext } from "../lib/next"
import { AuthAvatar } from "../components/AuthAvatar"
import { CopyText } from "../components/LangText"
import { PasswordField } from "../components/PasswordField"
import { copy } from "../lib/copy"
import { useAccount } from "../lib/account"
import { useLocale } from "../lib/locale"

export function LoginPage() {
  const { signIn } = useAccount()
  const { mode } = useLocale()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = safeNext(params.get("next"))
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(false)
  const [pending, setPending] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    setPending(true)
    setError(false)
    const code = await signIn(email, password)
    setPending(false)
    if (code) {
      setError(true)
      return
    }
    navigate(next)
  }

  return (
    <div className="page sheet auth-sheet">
      <AuthAvatar label={copy.login.vi} />
      <h1>
        <CopyText pair={copy.login} stack />
      </h1>
      <p className="auth-lead">
        <CopyText pair={copy.loginLead} stack />
      </p>
      <form className="account-form" onSubmit={(event) => void submit(event)}>
        <label>
          <CopyText pair={copy.email} />
          <input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <PasswordField value={password} onChange={setPassword} autoComplete="current-password" />
        {error && <p className="form-error">{mode === "en" ? copy.badLogin.en : mode === "vi" ? copy.badLogin.vi : `${copy.badLogin.vi} · ${copy.badLogin.en}`}</p>}
        <button type="submit" disabled={pending}>
          <CopyText pair={copy.login} />
        </button>
      </form>
      <p className="auth-switch">
        <Link to={withNext("/dang-ky", next)}>
          <CopyText pair={copy.register} />
        </Link>
      </p>
    </div>
  )
}

import { Link, useNavigate } from "react-router-dom"
import { copy } from "../lib/copy"
import { useAccount } from "../lib/account"
import { CopyText } from "./LangText"

export function AccountMenu() {
  const { user, signOut } = useAccount()
  const navigate = useNavigate()

  if (!user) {
    return (
      <div className="account-links">
        <Link to="/dang-nhap" className="mast-login">
          <CopyText pair={copy.login} />
        </Link>
        <Link to="/dang-ky" className="mast-login">
          <CopyText pair={copy.register} />
        </Link>
      </div>
    )
  }

  return (
    <div className="account-links">
      <span className="who">{user.email}</span>
      <button
        type="button"
        className="mast-login"
        onClick={() => {
          void signOut().then(() => navigate("/"))
        }}
      >
        <CopyText pair={copy.logout} />
      </button>
    </div>
  )
}

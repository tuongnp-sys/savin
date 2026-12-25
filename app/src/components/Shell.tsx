import { Link, NavLink } from "react-router-dom"
import type { ReactNode } from "react"
import { AccountMenu } from "./AccountMenu"
import { BrandMark } from "./BrandMark"
import { CopyText } from "./LangText"
import { ViewModeSwitch } from "./ViewModeSwitch"
import { useAccount } from "../lib/account"
import { copy } from "../lib/copy"

export function Shell({ children }: { children: ReactNode }) {
  const { user } = useAccount()
  return (
    <div className="app">
      <header className="mast">
        <Link to="/" className="wordmark">
          <BrandMark />
          Savin
        </Link>
        <nav>
          <NavLink to="/" end>
            <CopyText pair={copy.bank} />
          </NavLink>
          <NavLink to="/gia-lap">
            <CopyText pair={copy.simulate} />
          </NavLink>
          <NavLink to="/so-sanh">
            <CopyText pair={copy.compare} />
          </NavLink>
          <NavLink to="/kich-ban">
            <CopyText pair={copy.saved} />
          </NavLink>
          {user?.learnAccess && (
            <NavLink to="/hoc">
              <CopyText pair={copy.learnNav} />
            </NavLink>
          )}
          {user?.role === "admin" && (
            <NavLink to="/quan-tri">
              <CopyText pair={copy.adminPage} />
            </NavLink>
          )}
        </nav>
        <div className="mast-tools">
          <ViewModeSwitch />
          <AccountMenu />
        </div>
      </header>
      <p className="banner">
        <CopyText pair={copy.disclaimer} />
      </p>
      <main>{children}</main>
    </div>
  )
}

import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { AuthAvatar } from "../components/AuthAvatar"
import { CopyText, pairText } from "../components/LangText"
import { api } from "../lib/api"
import { useAccount } from "../lib/account"
import { copy } from "../lib/copy"
import { useLocale } from "../lib/locale"

type Overview = { users: number; admins: number; scenarios: number; database: boolean }
type UserRow = { id: string; email: string; role: "admin" | "user"; createdAt: string; scenarioCount: number }
type ScenarioRow = { id: string; userId: string; email: string; name: string; createdAt: string }
type InviteRow = {
  id: string
  label: string
  createdAt: string
  expiresAt: string
  status: "open" | "used" | "expired" | "revoked"
  redeemedEmail: string | null
  redeemedAt: string | null
}
type LearnerRow = { userId: string; email: string; grantedAt: string; inviteLabel: string | null }
type Tab = "overview" | "users" | "scenarios" | "learn"

export function AdminPage() {
  const { user, ready } = useAccount()
  const { mode } = useLocale()
  const [tab, setTab] = useState<Tab>("overview")
  const [overview, setOverview] = useState<Overview | null>(null)
  const [users, setUsers] = useState<UserRow[]>([])
  const [scenarios, setScenarios] = useState<ScenarioRow[]>([])
  const [invites, setInvites] = useState<InviteRow[]>([])
  const [learners, setLearners] = useState<LearnerRow[]>([])
  const [inviteLabel, setInviteLabel] = useState("")
  const [inviteDays, setInviteDays] = useState(14)
  const [freshLink, setFreshLink] = useState("")
  const [copied, setCopied] = useState(false)
  const [query, setQuery] = useState("")
  const [error, setError] = useState<"load" | "self" | null>(null)
  const [busy, setBusy] = useState(false)

  async function load() {
    setBusy(true)
    const [over, userList, scenarioList, learn] = await Promise.all([
      api("/api/admin/overview"),
      api("/api/admin/users"),
      api("/api/admin/scenarios"),
      api("/api/admin/learn"),
    ])
    setBusy(false)
    if (!over.ok || !userList.ok || !scenarioList.ok || !learn.ok) {
      setError("load")
      return
    }
    setError(null)
    setOverview(over.data as unknown as Overview)
    setUsers((userList.data.users as UserRow[] | undefined) ?? [])
    setScenarios((scenarioList.data.scenarios as ScenarioRow[] | undefined) ?? [])
    setInvites((learn.data.invites as InviteRow[] | undefined) ?? [])
    setLearners((learn.data.learners as LearnerRow[] | undefined) ?? [])
  }

  useEffect(() => {
    if (user?.role === "admin") void load()
  }, [user])

  const needle = query.trim().toLowerCase()
  const visibleUsers = useMemo(
    () => users.filter((row) => !needle || row.email.toLowerCase().includes(needle) || row.role.includes(needle)),
    [users, needle],
  )
  const visibleScenarios = useMemo(
    () => scenarios.filter((row) => !needle || row.name.toLowerCase().includes(needle) || row.email.toLowerCase().includes(needle)),
    [scenarios, needle],
  )

  if (!ready) return <div className="page" />
  if (!user || user.role !== "admin") {
    return (
      <div className="page sheet auth-sheet">
        <AuthAvatar label={copy.adminPage.vi} />
        <h1>
          <CopyText pair={copy.adminPage} stack />
        </h1>
        <p>
          <CopyText pair={copy.adminOnly} />
        </p>
        <Link to="/dang-nhap">
          <CopyText pair={copy.login} />
        </Link>
      </div>
    )
  }

  function confirmDelete() {
    return window.confirm(pairText(copy.confirmDelete, mode))
  }

  async function changeRole(id: string, role: "admin" | "user") {
    const result = await api("/api/admin/users", { method: "PATCH", body: JSON.stringify({ id, role }) })
    if (!result.ok) {
      setError(result.data.error === "self" ? "self" : "load")
      return
    }
    await load()
  }

  async function removeUser(id: string) {
    if (!confirmDelete()) return
    const result = await api(`/api/admin/users?id=${encodeURIComponent(id)}`, { method: "DELETE" })
    if (!result.ok) {
      setError(result.data.error === "self" ? "self" : "load")
      return
    }
    await load()
  }

  async function removeScenario(id: string) {
    if (!confirmDelete()) return
    const result = await api(`/api/admin/scenarios?id=${encodeURIComponent(id)}`, { method: "DELETE" })
    if (!result.ok) {
      setError("load")
      return
    }
    await load()
  }

  async function createInvite() {
    setBusy(true)
    const result = await api("/api/admin/learn", {
      method: "POST",
      body: JSON.stringify({ label: inviteLabel, days: inviteDays }),
    })
    setBusy(false)
    if (!result.ok || typeof result.data.path !== "string") {
      setError("load")
      return
    }
    setFreshLink(`${window.location.origin}${result.data.path}`)
    setCopied(false)
    setInviteLabel("")
    await load()
  }

  async function copyInvite() {
    if (!freshLink) return
    await navigator.clipboard.writeText(freshLink)
    setCopied(true)
  }

  async function revokeInvite(id: string) {
    if (!confirmDelete()) return
    const result = await api(`/api/admin/learn?id=${encodeURIComponent(id)}`, { method: "DELETE" })
    if (!result.ok) {
      setError("load")
      return
    }
    await load()
  }

  async function cutAccess(userId: string) {
    if (!confirmDelete()) return
    const result = await api(`/api/admin/learn?userId=${encodeURIComponent(userId)}`, { method: "DELETE" })
    if (!result.ok) {
      setError("load")
      return
    }
    await load()
  }

  function inviteStatus(status: InviteRow["status"]) {
    if (status === "used") return copy.inviteUsed
    if (status === "expired") return copy.inviteExpired
    if (status === "revoked") return copy.inviteRevoked
    return copy.inviteOpen
  }

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <p className="admin-kicker">
          <CopyText pair={copy.adminConsole} stack />
        </p>
        <strong className="admin-who">{user.email}</strong>
        <nav>
          <button type="button" className={tab === "overview" ? "is-on" : undefined} onClick={() => { setTab("overview"); setQuery("") }}>
            <CopyText pair={copy.overview} />
          </button>
          <button type="button" className={tab === "users" ? "is-on" : undefined} onClick={() => { setTab("users"); setQuery("") }}>
            <CopyText pair={copy.usersNav} />
          </button>
          <button type="button" className={tab === "scenarios" ? "is-on" : undefined} onClick={() => { setTab("scenarios"); setQuery("") }}>
            <CopyText pair={copy.scenariosNav} />
          </button>
          <button type="button" className={tab === "learn" ? "is-on" : undefined} onClick={() => { setTab("learn"); setQuery("") }}>
            <CopyText pair={copy.learnNav} />
          </button>
        </nav>
        <Link to="/" className="admin-back">
          <CopyText pair={copy.backToSite} />
        </Link>
      </aside>
      <section className="admin-main">
        <div className="admin-head">
          <div>
            <h1>
              <CopyText pair={tab === "overview" ? copy.overview : tab === "users" ? copy.usersNav : tab === "scenarios" ? copy.scenariosNav : copy.learnNav} stack />
            </h1>
            <p className="admin-lead">
              <CopyText pair={copy.adminLead} />
            </p>
          </div>
          <button type="button" onClick={() => void load()} disabled={busy}>
            <CopyText pair={copy.refresh} />
          </button>
        </div>
        {error && (
          <p className="form-error">
            <CopyText pair={error === "self" ? copy.selfLock : copy.loadError} />
          </p>
        )}
        {tab === "overview" && overview && (
          <>
            <div className="stats admin-stats">
              <div>
                <dt><CopyText pair={copy.userCount} /></dt>
                <dd>{overview.users}</dd>
              </div>
              <div>
                <dt><CopyText pair={copy.adminCount} /></dt>
                <dd>{overview.admins}</dd>
              </div>
              <div>
                <dt><CopyText pair={copy.scenarioCount} /></dt>
                <dd>{overview.scenarios}</dd>
              </div>
              <div>
                <dt><CopyText pair={copy.system} /></dt>
                <dd>
                  <CopyText pair={overview.database ? copy.dbOn : copy.dbOff} />
                </dd>
              </div>
            </div>
            <div className="admin-panels">
              <section className="card">
                <h2>
                  <CopyText pair={copy.recentUsers} />
                </h2>
                {users.length === 0 ? (
                  <p><CopyText pair={copy.emptyUsers} /></p>
                ) : (
                  <ul className="admin-mini">
                    {users.slice(0, 5).map((row) => (
                      <li key={row.id}>
                        <span>{row.email}</span>
                        <span className={row.role === "admin" ? "role-pill is-admin" : "role-pill"}>
                          <CopyText pair={row.role === "admin" ? copy.adminRole : copy.userRole} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
              <section className="card">
                <h2>
                  <CopyText pair={copy.recentScenarios} />
                </h2>
                {scenarios.length === 0 ? (
                  <p><CopyText pair={copy.emptyScenarios} /></p>
                ) : (
                  <ul className="admin-mini">
                    {scenarios.slice(0, 5).map((row) => (
                      <li key={row.id}>
                        <span>{row.name}</span>
                        <span className="muted">{row.email}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          </>
        )}
        {(tab === "users" || tab === "scenarios") && (
          <label className="admin-search">
            <CopyText pair={copy.search} stack />
            <input value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
        )}
        {tab === "users" && (
          visibleUsers.length === 0 ? (
            <p className="card"><CopyText pair={users.length === 0 ? copy.emptyUsers : copy.noMatch} /></p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th><CopyText pair={copy.email} /></th>
                    <th><CopyText pair={copy.role} /></th>
                    <th><CopyText pair={copy.scenarioCount} /></th>
                    <th><CopyText pair={copy.createdAt} /></th>
                    <th><CopyText pair={copy.actions} /></th>
                  </tr>
                </thead>
                <tbody>
                  {visibleUsers.map((row) => (
                    <tr key={row.id}>
                      <td>
                        <span className="user-cell">
                          <span className="mini-avatar" aria-hidden="true">{row.email.slice(0, 1).toUpperCase()}</span>
                          {row.email}
                        </span>
                      </td>
                      <td>
                        <span className={row.role === "admin" ? "role-pill is-admin" : "role-pill"}>
                          <CopyText pair={row.role === "admin" ? copy.adminRole : copy.userRole} />
                        </span>
                      </td>
                      <td>{row.scenarioCount}</td>
                      <td>{row.createdAt.slice(0, 10)}</td>
                      <td className="admin-actions">
                        {row.role === "admin" ? (
                          <button type="button" onClick={() => void changeRole(row.id, "user")} disabled={row.id === user.id}>
                            <CopyText pair={copy.makeUser} />
                          </button>
                        ) : (
                          <button type="button" onClick={() => void changeRole(row.id, "admin")}>
                            <CopyText pair={copy.makeAdmin} />
                          </button>
                        )}
                        <button type="button" className="is-danger" onClick={() => void removeUser(row.id)} disabled={row.id === user.id}>
                          <CopyText pair={copy.remove} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}
        {tab === "learn" && (
          <>
            <form
              className="account-form invite-form"
              onSubmit={(event) => {
                event.preventDefault()
                void createInvite()
              }}
            >
              <label>
                <CopyText pair={copy.inviteLabel} />
                <input value={inviteLabel} onChange={(event) => setInviteLabel(event.target.value)} maxLength={80} />
              </label>
              <label>
                <CopyText pair={copy.inviteDays} />
                <input
                  type="number"
                  min={1}
                  max={90}
                  value={inviteDays}
                  onChange={(event) => setInviteDays(Number(event.target.value) || 14)}
                />
              </label>
              <button type="submit" disabled={busy}>
                <CopyText pair={copy.inviteCreate} />
              </button>
            </form>
            <p className="admin-lead">
              <CopyText pair={copy.inviteHint} stack />
            </p>
            {freshLink && (
              <div className="card invite-fresh">
                <p className="invite-link">{freshLink}</p>
                <button type="button" onClick={() => void copyInvite()}>
                  <CopyText pair={copy.inviteCopy} />
                </button>
                {copied && (
                  <p>
                    <CopyText pair={copy.inviteCopied} />
                  </p>
                )}
              </div>
            )}
            {invites.length === 0 ? (
              <p className="card"><CopyText pair={copy.inviteEmpty} /></p>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th><CopyText pair={copy.inviteLabel} /></th>
                      <th><CopyText pair={copy.inviteStatus} /></th>
                      <th><CopyText pair={copy.expiresAt} /></th>
                      <th><CopyText pair={copy.email} /></th>
                      <th><CopyText pair={copy.actions} /></th>
                    </tr>
                  </thead>
                  <tbody>
                    {invites.map((row) => (
                      <tr key={row.id}>
                        <td>{row.label}</td>
                        <td><CopyText pair={inviteStatus(row.status)} /></td>
                        <td>{row.expiresAt.slice(0, 10)}</td>
                        <td>{row.redeemedEmail ?? "—"}</td>
                        <td>
                          {row.status === "open" && (
                            <button type="button" className="is-danger" onClick={() => void revokeInvite(row.id)}>
                              <CopyText pair={copy.inviteRevoke} />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <h2>
              <CopyText pair={copy.inviteLearners} stack />
            </h2>
            {learners.length === 0 ? (
              <p className="card"><CopyText pair={copy.emptyUsers} /></p>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th><CopyText pair={copy.email} /></th>
                      <th><CopyText pair={copy.inviteLabel} /></th>
                      <th><CopyText pair={copy.createdAt} /></th>
                      <th><CopyText pair={copy.actions} /></th>
                    </tr>
                  </thead>
                  <tbody>
                    {learners.map((row) => (
                      <tr key={row.userId}>
                        <td>{row.email}</td>
                        <td>{row.inviteLabel ?? "—"}</td>
                        <td>{row.grantedAt.slice(0, 10)}</td>
                        <td>
                          <button type="button" className="is-danger" onClick={() => void cutAccess(row.userId)}>
                            <CopyText pair={copy.inviteCut} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
        {tab === "scenarios" && (
          visibleScenarios.length === 0 ? (
            <p className="card"><CopyText pair={scenarios.length === 0 ? copy.emptyScenarios : copy.noMatch} /></p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th><CopyText pair={copy.saveName} /></th>
                    <th><CopyText pair={copy.email} /></th>
                    <th><CopyText pair={copy.createdAt} /></th>
                    <th><CopyText pair={copy.actions} /></th>
                  </tr>
                </thead>
                <tbody>
                  {visibleScenarios.map((row) => (
                    <tr key={row.id}>
                      <td>{row.name}</td>
                      <td>{row.email}</td>
                      <td>{row.createdAt.slice(0, 10)}</td>
                      <td>
                        <button type="button" className="is-danger" onClick={() => void removeScenario(row.id)}>
                          <CopyText pair={copy.remove} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}
      </section>
    </div>
  )
}

import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { CopyText } from "../components/LangText"
import { copy } from "../lib/copy"
import { useAccount } from "../lib/account"
import { api } from "../lib/api"
import { readDraft } from "../lib/scenario"

type Saved = { id: string; name: string; createdAt: string; payload: unknown }

export function SavedPage() {
  const { user, ready } = useAccount()
  const navigate = useNavigate()
  const [items, setItems] = useState<Saved[]>([])

  useEffect(() => {
    if (!user) return
    void api("/api/scenarios").then((result) => {
      const rows = Array.isArray(result.data.scenarios) ? (result.data.scenarios as Saved[]) : []
      setItems(rows)
    })
  }, [user])

  async function remove(id: string) {
    await api(`/api/scenarios?id=${encodeURIComponent(id)}`, { method: "DELETE" })
    setItems((current) => current.filter((item) => item.id !== id))
  }

  if (!ready) return <div className="page" />

  if (!user) {
    return (
      <div className="page">
        <h1>
          <CopyText pair={copy.saved} stack />
        </h1>
        <p>
          <CopyText pair={copy.needLogin} />{" "}
          <Link to="/dang-nhap">
            <CopyText pair={copy.login} />
          </Link>
        </p>
      </div>
    )
  }

  return (
    <div className="page">
      <h1>
        <CopyText pair={copy.saved} stack />
      </h1>
      {items.length === 0 && (
        <p>
          <CopyText pair={copy.noSaved} />
        </p>
      )}
      <ul className="saved-list">
        {items.map((item) => (
          <li key={item.id}>
            <strong>{item.name}</strong>
            <span>{item.createdAt.slice(0, 10)}</span>
            <button
              type="button"
              onClick={() => {
                const draft = readDraft(item.payload)
                if (draft) navigate("/gia-lap", { state: { draft } })
              }}
            >
              <CopyText pair={copy.load} />
            </button>
            <button type="button" className="is-quiet" onClick={() => void remove(item.id)}>
              <CopyText pair={copy.remove} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

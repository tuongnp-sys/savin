import { useMemo, useState } from "react"
import { Link, useLocation, useSearchParams } from "react-router-dom"
import { CopyText } from "../components/LangText"
import { Disclaimer } from "../components/Disclaimer"
import { LedgerTable } from "../components/LedgerTable"
import { RulesBox } from "../components/RulesBox"
import { ScenarioForm } from "../components/ScenarioForm"
import { copy } from "../lib/copy"
import { useAccount } from "../lib/account"
import { api } from "../lib/api"
import { todayIso } from "../lib/interest/dates"
import { formatDong } from "../lib/interest/money"
import { PRODUCTS, type ProductId } from "../lib/interest/products"
import { simulate } from "../lib/interest/simulate"
import { asInput, freshDraft, readDraft, type ScenarioDraft } from "../lib/scenario"
import { useLocale } from "../lib/locale"

function productFromQuery(value: string | null): ProductId {
  return PRODUCTS.some((item) => item.id === value) ? (value as ProductId) : "termEnd"
}

export function SimulatePage() {
  const [params] = useSearchParams()
  const location = useLocation()
  const { user } = useAccount()
  const { mode } = useLocale()
  const locale = mode === "en" ? "en" : "vi"
  const loaded = readDraft((location.state as { draft?: unknown } | null)?.draft ?? null)
  const [draft, setDraft] = useState<ScenarioDraft>(() => loaded ?? freshDraft(productFromQuery(params.get("sp"))))
  const [ran, setRan] = useState(true)
  const [saveName, setSaveName] = useState(draft.name)
  const [saveMsg, setSaveMsg] = useState<"ok" | "need" | null>(null)

  const result = useMemo(() => (ran ? simulate(asInput(draft)) : null), [draft, ran])

  async function save() {
    if (!user) {
      setSaveMsg("need")
      return
    }
    const saved = await api("/api/scenarios", {
      method: "POST",
      body: JSON.stringify({ name: saveName.trim() || draft.name, payload: draft }),
    })
    setSaveMsg(saved.ok ? "ok" : "need")
  }

  return (
    <div className="page wide">
      <h1>
        <CopyText pair={copy.simulate} stack />
      </h1>
      <Disclaimer />
      <ScenarioForm draft={draft} onChange={setDraft} />
      <div className="actions">
        <button type="button" className="is-primary" onClick={() => setRan(true)}>
          <CopyText pair={copy.run} />
        </button>
        <button
          type="button"
          className="is-primary"
          onClick={() => {
            setDraft({ ...draft, asOfDate: todayIso(), settle: true })
            setRan(true)
          }}
        >
          <CopyText pair={copy.withdrawToday} />
        </button>
      </div>
      {result && (
        <section className="result">
          <h2>
            <CopyText pair={copy.result} stack />
          </h2>
          {result.firstMaturity && (
            <p>
              <CopyText pair={copy.maturity} />: {result.firstMaturity}
            </p>
          )}
          {result.earlySettlement && (
            <p className="warn">
              <CopyText pair={copy.earlyFlag} stack />
            </p>
          )}
          <dl className="stats">
            <div>
              <dt><CopyText pair={copy.principalIn} /></dt>
              <dd>{formatDong(result.principalIn, locale)}</dd>
            </div>
            <div>
              <dt><CopyText pair={copy.interestPaid} /></dt>
              <dd>{formatDong(result.interestPaid, locale)}</dd>
            </div>
            <div>
              <dt><CopyText pair={copy.endingBalance} /></dt>
              <dd>{formatDong(result.endingBalance, locale)}</dd>
            </div>
            <div>
              <dt><CopyText pair={copy.cashOnHand} /></dt>
              <dd>{formatDong(result.cashOnHand, locale)}</dd>
            </div>
          </dl>
          <h3>
            <CopyText pair={copy.ledger} stack />
          </h3>
          <LedgerTable rows={result.rows} />
          <div className="save-box">
            <label>
              <CopyText pair={copy.saveName} />
              <input value={saveName} onChange={(event) => setSaveName(event.target.value)} />
            </label>
            <button type="button" onClick={() => void save()}>
              <CopyText pair={copy.save} />
            </button>
            {saveMsg === "need" && (
              <p>
                <CopyText pair={copy.needLogin} /> <Link to="/dang-nhap"><CopyText pair={copy.login} /></Link>
              </p>
            )}
            {saveMsg === "ok" && (
              <p>
                <CopyText pair={copy.savedOk} />
              </p>
            )}
          </div>
        </section>
      )}
      <RulesBox />
    </div>
  )
}

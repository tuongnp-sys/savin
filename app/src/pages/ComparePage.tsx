import { useMemo, useState } from "react"
import { CopyText } from "../components/LangText"
import { Disclaimer } from "../components/Disclaimer"
import { ProductIcon } from "../components/ProductIcon"
import { RulesBox } from "../components/RulesBox"
import { ScenarioForm } from "../components/ScenarioForm"
import { copy } from "../lib/copy"
import { formatDong } from "../lib/interest/money"
import { simulate } from "../lib/interest/simulate"
import { asInput, freshDraft, type ScenarioDraft } from "../lib/scenario"
import { useLocale } from "../lib/locale"

export function ComparePage() {
  const { mode } = useLocale()
  const locale = mode === "en" ? "en" : "vi"
  const [drafts, setDrafts] = useState<ScenarioDraft[]>([freshDraft("termEnd"), freshDraft("termMonthly")])
  const results = useMemo(() => drafts.map((draft) => simulate(asInput(draft))), [drafts])

  return (
    <div className="page wide">
      <h1>
        <CopyText pair={copy.compare} stack />
      </h1>
      <Disclaimer />
      <p>
        <CopyText pair={copy.compareHint} stack />
      </p>
      <div className="compare-grid">
        {drafts.map((draft, index) => (
          <section key={index} className="card">
            <div className="card-head">
              <ProductIcon product={draft.product} />
              <h2>
                <CopyText pair={copy.scenario} /> {index + 1}
              </h2>
            </div>
            <ScenarioForm
              draft={draft}
              onChange={(next) => setDrafts(drafts.map((item, i) => (i === index ? next : item)))}
            />
            <dl className="stats">
              <div>
                <dt><CopyText pair={copy.interestPaid} /></dt>
                <dd>{formatDong(results[index].interestPaid, locale)}</dd>
              </div>
              <div>
                <dt><CopyText pair={copy.cashOnHand} /></dt>
                <dd>{formatDong(results[index].cashOnHand, locale)}</dd>
              </div>
            </dl>
            {drafts.length > 2 && (
              <button type="button" className="is-quiet" onClick={() => setDrafts(drafts.filter((_, i) => i !== index))}>
                <CopyText pair={copy.remove} />
              </button>
            )}
          </section>
        ))}
      </div>
      {drafts.length < 3 && (
        <button type="button" className="is-quiet" onClick={() => setDrafts([...drafts, freshDraft("accumulate")])}>
          <CopyText pair={copy.addScenario} />
        </button>
      )}
      <RulesBox />
    </div>
  )
}

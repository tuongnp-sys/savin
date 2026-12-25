import { copy } from "../lib/copy"
import { PRODUCTS, TERM_OPTIONS, type LadderTier, type Payout, type ProductId, type Rollover, type TermMonths } from "../lib/interest/products"
import type { CashMove } from "../lib/interest/simulate"
import { applyProduct, applyTerm, horizonDate, type ScenarioDraft } from "../lib/scenario"
import { useLocale } from "../lib/locale"
import { CopyText, pairText } from "./LangText"

type Props = {
  draft: ScenarioDraft
  onChange: (draft: ScenarioDraft) => void
}

export function ScenarioForm({ draft, onChange }: Props) {
  const { mode } = useLocale()

  function patch(partial: Partial<ScenarioDraft>) {
    onChange({ ...draft, ...partial })
  }

  function setMove(index: number, partial: Partial<CashMove>) {
    const moves = draft.moves.map((move, i) => (i === index ? { ...move, ...partial } : move))
    patch({ moves })
  }

  function setTier(index: number, partial: Partial<LadderTier>) {
    const ladder = draft.ladder.map((tier, i) => (i === index ? { ...tier, ...partial } : tier))
    patch({ ladder })
  }

  return (
    <form className="sim-form" onSubmit={(event) => event.preventDefault()}>
      <label>
        <CopyText pair={copy.product} />
        <select
          value={draft.product}
          onChange={(event) => onChange(applyProduct(draft, event.target.value as ProductId))}
        >
          {PRODUCTS.map((item) => (
            <option key={item.id} value={item.id}>
              {pairText(item.name, mode)}
            </option>
          ))}
        </select>
      </label>
      <label>
        <CopyText pair={copy.term} />
        <select
          value={draft.termMonths}
          disabled={draft.product === "demand"}
          onChange={(event) => onChange(applyTerm(draft, Number(event.target.value) as TermMonths))}
        >
          {TERM_OPTIONS.filter((term) => (draft.product === "demand" ? term === 0 : term !== 0)).map((term) => (
            <option key={term} value={term}>
              {term === 0 ? pairText(copy.demandTerm, mode) : `${term} ${pairText(copy.months, mode)}`}
            </option>
          ))}
        </select>
      </label>
      <label>
        <CopyText pair={copy.amount} />
        <input
          type="number"
          min={0}
          step={1000}
          value={draft.openingAmount}
          onChange={(event) => patch({ openingAmount: Number(event.target.value) })}
        />
      </label>
      {draft.product !== "ladder" && (
        <label>
          <CopyText pair={copy.rate} />
          <input
            type="number"
            min={0}
            step={0.1}
            value={draft.annualRate}
            onChange={(event) => patch({ annualRate: Number(event.target.value) })}
          />
        </label>
      )}
      <label>
        <CopyText pair={copy.demandRate} />
        <input
          type="number"
          min={0}
          step={0.1}
          value={draft.demandRate}
          onChange={(event) => patch({ demandRate: Number(event.target.value) })}
        />
      </label>
      <label>
        <CopyText pair={copy.startDate} />
        <input type="date" value={draft.startDate} onChange={(event) => patch({ startDate: event.target.value })} />
      </label>
      <label>
        <CopyText pair={copy.asOfDate} />
        <input type="date" value={draft.asOfDate} onChange={(event) => patch({ asOfDate: event.target.value })} />
      </label>
      {draft.product === "online" && (
        <label>
          <CopyText pair={copy.onlinePayout} />
          <select
            value={draft.onlinePayout}
            onChange={(event) => patch({ onlinePayout: event.target.value as Payout })}
          >
            <option value="end">{pairText(copy.payoutEnd, mode)}</option>
            <option value="prepaid">{pairText(copy.payoutPrepaid, mode)}</option>
            <option value="monthly">{pairText(copy.payoutMonth, mode)}</option>
            <option value="quarterly">{pairText(copy.payoutQuarter, mode)}</option>
          </select>
        </label>
      )}
      {draft.product !== "demand" && (
        <>
          <label>
            <CopyText pair={copy.rollover} />
            <select
              value={draft.rollover}
              onChange={(event) => {
                const rollover = event.target.value as Rollover
                const rolloverTimes = rollover === "none" ? 0 : Math.max(1, draft.rolloverTimes)
                patch({
                  rollover,
                  rolloverTimes,
                  asOfDate: horizonDate(draft.startDate, draft.termMonths, rollover, rolloverTimes),
                })
              }}
            >
              <option value="none">{pairText(copy.rollNone, mode)}</option>
              <option value="principal">{pairText(copy.rollPrincipal, mode)}</option>
              <option value="compound">{pairText(copy.rollCompound, mode)}</option>
            </select>
          </label>
          {draft.rollover !== "none" && (
            <label>
              <CopyText pair={copy.rollTimes} />
              <input
                type="number"
                min={1}
                max={12}
                value={draft.rolloverTimes}
                onChange={(event) => {
                  const rolloverTimes = Math.max(1, Number(event.target.value) || 1)
                  patch({
                    rolloverTimes,
                    asOfDate: horizonDate(draft.startDate, draft.termMonths, draft.rollover, rolloverTimes),
                  })
                }}
              />
            </label>
          )}
        </>
      )}
      {draft.product === "ladder" && (
        <fieldset>
          <legend>
            <CopyText pair={copy.ladderTiers} />
          </legend>
          {draft.ladder.map((tier, index) => (
            <div className="move-row" key={`${tier.from}-${index}`}>
              <label>
                <CopyText pair={copy.ladderFrom} />
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={tier.from}
                  onChange={(event) => setTier(index, { from: Number(event.target.value) })}
                />
              </label>
              <label>
                <CopyText pair={copy.ladderRate} />
                <input
                  type="number"
                  min={0}
                  step={0.1}
                  value={tier.annualRate}
                  onChange={(event) => setTier(index, { annualRate: Number(event.target.value) })}
                />
              </label>
              <button
                type="button"
                className="is-quiet"
                disabled={draft.ladder.length < 2}
                onClick={() => patch({ ladder: draft.ladder.filter((_, i) => i !== index) })}
              >
                <CopyText pair={copy.remove} />
              </button>
            </div>
          ))}
          <button
            type="button"
            className="is-quiet"
            onClick={() => {
              const last = draft.ladder.at(-1)
              patch({
                ladder: [...draft.ladder, { from: (last?.from ?? 0) + 50_000_000, annualRate: (last?.annualRate ?? 4.5) + 0.5 }],
              })
            }}
          >
            <CopyText pair={copy.addTier} />
          </button>
        </fieldset>
      )}
      <label className="check">
        <input type="checkbox" checked={draft.settle} onChange={(event) => patch({ settle: event.target.checked })} />
        <CopyText pair={copy.settle} />
      </label>
      <fieldset>
        <legend>
          <CopyText pair={copy.moves} />
        </legend>
        {draft.moves.map((move, index) => (
          <div className="move-row" key={`${move.date}-${index}`}>
            <input type="date" value={move.date} onChange={(event) => setMove(index, { date: event.target.value })} />
            <select value={move.kind} onChange={(event) => setMove(index, { kind: event.target.value as CashMove["kind"] })}>
              <option value="in">{pairText(copy.moveIn, mode)}</option>
              <option value="out">{pairText(copy.moveOut, mode)}</option>
            </select>
            <input
              type="number"
              min={0}
              step={1000}
              value={move.amount}
              onChange={(event) => setMove(index, { amount: Number(event.target.value) })}
            />
            <button type="button" className="is-quiet" onClick={() => patch({ moves: draft.moves.filter((_, i) => i !== index) })}>
              <CopyText pair={copy.remove} />
            </button>
          </div>
        ))}
        <button
          type="button"
          className="is-quiet"
          onClick={() =>
            patch({
              moves: [...draft.moves, { date: draft.startDate, kind: "in", amount: 1_000_000 }],
            })
          }
        >
          <CopyText pair={copy.addMove} />
        </button>
      </fieldset>
    </form>
  )
}

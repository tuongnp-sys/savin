import { addMonths, todayIso } from "./interest/dates"
import { PRODUCTS, sampleRate, type Payout, type ProductId, type Rollover, type TermMonths } from "./interest/products"
import { defaultInput, type CashMove, type SimulateInput } from "./interest/simulate"

export function horizonDate(startDate: string, termMonths: TermMonths, rollover: Rollover, rolloverTimes: number) {
  if (termMonths === 0) return addMonths(startDate, 1)
  const periods = rollover === "none" ? 1 : 1 + Math.max(1, Math.floor(rolloverTimes || 1))
  let date = startDate
  for (let i = 0; i < periods; i++) date = addMonths(date, termMonths)
  return date
}

export type ScenarioDraft = SimulateInput & { name: string }

export function freshDraft(product: ProductId = "termEnd"): ScenarioDraft {
  const meta = PRODUCTS.find((item) => item.id === product) ?? PRODUCTS[1]
  const startDate = todayIso()
  const termMonths = meta.defaultTerm
  const rollover = meta.defaultRollover
  const rolloverTimes = rollover === "none" ? 0 : 1
  const asOfDate = horizonDate(startDate, termMonths, rollover, rolloverTimes)
  return {
    name: meta.name.vi,
    ...defaultInput({
      product: meta.id,
      termMonths,
      annualRate: sampleRate(meta.id, termMonths),
      startDate,
      asOfDate,
      openingAmount: 10_000_000,
      rollover,
      rolloverTimes,
      settle: true,
    }),
  }
}

export function applyProduct(draft: ScenarioDraft, product: ProductId): ScenarioDraft {
  const next = freshDraft(product)
  return {
    ...next,
    openingAmount: draft.openingAmount,
    startDate: draft.startDate,
    demandRate: draft.demandRate,
    moves: draft.moves,
    name: next.name,
    asOfDate: horizonDate(draft.startDate, next.termMonths, next.rollover, next.rolloverTimes),
  }
}

export function applyTerm(draft: ScenarioDraft, termMonths: TermMonths): ScenarioDraft {
  return {
    ...draft,
    termMonths,
    annualRate: sampleRate(draft.product, termMonths),
    asOfDate: horizonDate(draft.startDate, termMonths, draft.rollover, draft.rolloverTimes),
  }
}

export function asInput(draft: ScenarioDraft): SimulateInput {
  return {
    product: draft.product,
    termMonths: draft.termMonths,
    annualRate: draft.annualRate,
    demandRate: draft.demandRate,
    startDate: draft.startDate,
    asOfDate: draft.asOfDate,
    openingAmount: draft.openingAmount,
    moves: draft.moves,
    rollover: draft.rollover,
    rolloverTimes: draft.rolloverTimes,
    ladder: draft.ladder,
    onlinePayout: draft.onlinePayout,
    settle: draft.settle,
    minBalance: draft.minBalance,
  }
}

export function readDraft(value: unknown): ScenarioDraft | null {
  if (!value || typeof value !== "object") return null
  const row = value as Partial<ScenarioDraft>
  if (!row.product || !row.startDate || !row.asOfDate) return null
  return {
    ...freshDraft(row.product),
    ...row,
    moves: Array.isArray(row.moves) ? (row.moves as CashMove[]) : [],
    name: typeof row.name === "string" ? row.name : freshDraft(row.product).name,
    onlinePayout: (row.onlinePayout as Payout) ?? "end",
    rollover: (row.rollover as Rollover) ?? "none",
  }
}

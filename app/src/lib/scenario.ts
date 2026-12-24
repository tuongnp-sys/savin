import { addMonths, todayIso } from "./interest/dates"
import { PRODUCTS, sampleRate, type Payout, type ProductId, type Rollover, type TermMonths } from "./interest/products"
import { defaultInput, type CashMove, type SimulateInput } from "./interest/simulate"

export type ScenarioDraft = SimulateInput & { name: string }

export function freshDraft(product: ProductId = "termEnd"): ScenarioDraft {
  const meta = PRODUCTS.find((item) => item.id === product) ?? PRODUCTS[1]
  const startDate = todayIso()
  const termMonths = meta.defaultTerm
  const asOfDate = termMonths === 0 ? addMonths(startDate, 1) : addMonths(startDate, termMonths)
  return {
    name: meta.name.vi,
    ...defaultInput({
      product: meta.id,
      termMonths,
      annualRate: sampleRate(meta.id, termMonths),
      startDate,
      asOfDate,
      openingAmount: 10_000_000,
      rollover: meta.defaultRollover,
      rolloverTimes: meta.defaultRollover === "none" ? 0 : 1,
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
  }
}

export function applyTerm(draft: ScenarioDraft, termMonths: TermMonths): ScenarioDraft {
  const asOfDate = termMonths === 0 ? addMonths(draft.startDate, 1) : addMonths(draft.startDate, termMonths)
  return {
    ...draft,
    termMonths,
    annualRate: sampleRate(draft.product, termMonths),
    asOfDate,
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

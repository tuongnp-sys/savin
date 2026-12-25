import { addDays, addMonths, compareIso, minIso } from "./dates.ts"
import { dailyInterest, roundDong } from "./money.ts"
import {
  MIN_BALANCE,
  SAMPLE_DEMAND_RATE,
  SAMPLE_LADDER,
  ladderRate,
  payoutOf,
  productById,
  type LadderTier,
  type Payout,
  type ProductId,
  type Rollover,
  type TermMonths,
} from "./products.ts"

export type CashMove = {
  date: string
  kind: "in" | "out"
  amount: number
}

export type SimulateInput = {
  product: ProductId
  termMonths: TermMonths
  annualRate: number
  demandRate: number
  startDate: string
  asOfDate: string
  openingAmount: number
  moves: CashMove[]
  rollover: Rollover
  rolloverTimes: number
  ladder: LadderTier[]
  onlinePayout: Payout
  settle: boolean
  minBalance: number
}

export type LedgerRow = {
  date: string
  events: string[]
  balance: number
  dailyInterest: number
  accruedInterest: number
  paidInterest: number
  rate: number
}

export type SimulateResult = {
  rows: LedgerRow[]
  principalIn: number
  principalOut: number
  interestPaid: number
  endingBalance: number
  cashOnHand: number
  firstMaturity: string | null
  earlySettlement: boolean
  payout: Payout
}

type Lot = { date: string; amount: number; accrued: number; paidTerm: number; prepaidCovered: boolean }

type Book = {
  lots: Lot[]
  accrued: number
  paid: number
  cashOut: number
  principalIn: number
  principalOut: number
  rows: LedgerRow[]
}

export function defaultInput(partial: Partial<SimulateInput> & Pick<SimulateInput, "product">): SimulateInput {
  const meta = productById(partial.product)
  const rollover = partial.rollover ?? meta.defaultRollover
  return {
    product: partial.product,
    termMonths: partial.termMonths ?? meta.defaultTerm,
    annualRate: partial.annualRate ?? 5.5,
    demandRate: partial.demandRate ?? SAMPLE_DEMAND_RATE,
    startDate: partial.startDate ?? "2026-01-01",
    asOfDate: partial.asOfDate ?? "2027-01-01",
    openingAmount: partial.openingAmount ?? 10_000_000,
    moves: partial.moves ?? [],
    rollover,
    rolloverTimes: partial.rolloverTimes ?? (rollover === "none" ? 0 : 1),
    ladder: partial.ladder ?? SAMPLE_LADDER,
    onlinePayout: partial.onlinePayout ?? "end",
    settle: partial.settle ?? true,
    minBalance: partial.minBalance ?? MIN_BALANCE,
  }
}

export function simulate(raw: SimulateInput): SimulateResult {
  const input = normalize(raw)
  const payout = payoutOf(input.product, input.onlinePayout)
  const demandLike = input.product === "demand" || input.termMonths === 0
  const firstMaturity = demandLike ? null : addMonths(input.startDate, input.termMonths)
  const early = Boolean(input.settle && firstMaturity && compareIso(input.asOfDate, firstMaturity) < 0)

  if (demandLike) {
    return runDemand(input, payout, firstMaturity, false)
  }
  if (early) {
    const preview = runTerm({ ...input, settle: false }, payout, firstMaturity)
    const demand = runDemand(input, payout, firstMaturity, true)
    return withEarlyClawback(demand, preview)
  }
  return runTerm(input, payout, firstMaturity)
}

function normalize(raw: SimulateInput): SimulateInput {
  const moves = raw.moves
    .filter((move) => move.amount > 0 && Boolean(move.date))
    .map((move) => ({ ...move, amount: roundDong(move.amount) }))
    .sort((left, right) => compareIso(left.date, right.date) || (left.kind === "in" ? -1 : 1))
  return {
    ...raw,
    openingAmount: Math.max(0, roundDong(raw.openingAmount)),
    annualRate: Number(raw.annualRate) || 0,
    demandRate: Number(raw.demandRate) || 0,
    rolloverTimes: Math.max(0, Math.min(12, Math.floor(raw.rolloverTimes || 0))),
    moves,
    ladder: raw.ladder.length ? raw.ladder : SAMPLE_LADDER,
  }
}

function runDemand(
  input: SimulateInput,
  payout: Payout,
  firstMaturity: string | null,
  early: boolean,
): SimulateResult {
  const book = emptyBook()
  openBook(book, input, true)
  walkDays(book, input, input.startDate, input.asOfDate, () => input.demandRate, true, "end")
  if (input.asOfDate !== input.startDate) applyMoves(book, input, input.asOfDate, true)
  if (input.settle || input.product === "demand" || early) {
    payAccrued(book, input.asOfDate, early ? "early-settle" : "settle")
    closePrincipal(book, input.asOfDate)
  }
  stamp(book, input.asOfDate, input.demandRate)
  return finish(book, payout, firstMaturity, early)
}

function runTerm(input: SimulateInput, payout: Payout, firstMaturity: string | null): SimulateResult {
  const book = emptyBook()
  openBook(book, input, false)
  if (payout === "prepaid") payPrepaid(book, input, input.startDate, firstMaturity ?? input.asOfDate, input.openingAmount, "opening")

  let periodStart = input.startDate
  let rollsLeft = input.rollover === "none" ? 0 : input.rolloverTimes
  let maturity = addMonths(periodStart, input.termMonths)

  while (true) {
    const until = minIso(input.asOfDate, maturity)
    walkDays(book, input, periodStart, until, (balance) => currentRate(input, balance), false, payout, periodStart, maturity)

    if (compareIso(input.asOfDate, maturity) < 0) {
      if (input.asOfDate !== periodStart) applyMoves(book, input, input.asOfDate, false)
      stamp(book, input.asOfDate, currentRate(input, total(book)))
      return finish(book, payout, firstMaturity, false)
    }

    applyMoves(book, input, maturity, false)
    const continueAfterMaturity = compareIso(input.asOfDate, maturity) > 0
    const stayOpenOnMaturity = compareIso(input.asOfDate, maturity) === 0 && !input.settle
    const rolling = rollsLeft > 0 && (continueAfterMaturity || stayOpenOnMaturity)
    if (rolling && input.rollover === "compound") {
      capitalize(book, maturity)
    } else {
      payAccrued(book, maturity, rolling ? "rollover-principal" : "maturity")
    }

    if (!rolling) {
      if (input.settle) closePrincipal(book, maturity)
      stamp(book, maturity, currentRate(input, total(book)))
      if (!input.settle && compareIso(input.asOfDate, maturity) > 0) {
        walkDays(book, input, maturity, input.asOfDate, () => input.demandRate, true, "end")
        applyMoves(book, input, input.asOfDate, true)
        stamp(book, input.asOfDate, input.demandRate)
      }
      return finish(book, payout, firstMaturity, false)
    }

    rollsLeft -= 1
    periodStart = maturity
    maturity = addMonths(periodStart, input.termMonths)
    if (payout === "prepaid") payPrepaid(book, input, periodStart, maturity, total(book), "all")
    if (stayOpenOnMaturity) {
      walkDays(book, input, periodStart, addDays(periodStart, 1), (balance) => currentRate(input, balance), false, payout, periodStart, maturity)
      stamp(book, periodStart, currentRate(input, total(book)))
      return finish(book, payout, firstMaturity, false)
    }
  }
}

function walkDays(
  book: Book,
  input: SimulateInput,
  from: string,
  toExclusive: string,
  rateOf: (balance: number) => number,
  demandLike: boolean,
  payout: Payout,
  periodStart?: string,
  maturity?: string,
) {
  for (let date = from; compareIso(date, toExclusive) < 0; date = addDays(date, 1)) {
    if (date !== from) applyMoves(book, input, date, demandLike)
    if (periodStart && maturity) maybeSchedulePay(book, payout, periodStart, maturity, date)
    const balance = total(book)
    const rate = rateOf(balance)
    const base = payout === "prepaid" ? prepaidDailyBase(book) : balance
    const interest = dailyInterest(base, rate)
    creditLots(book, interest, payout === "prepaid")
    book.accrued += interest
    book.rows.push({
      date,
      events: [],
      balance,
      dailyInterest: interest,
      accruedInterest: book.accrued,
      paidInterest: book.paid,
      rate,
    })
  }
}

function maybeSchedulePay(book: Book, payout: Payout, periodStart: string, maturity: string, date: string) {
  if (payout !== "monthly" && payout !== "quarterly") return
  if (compareIso(date, periodStart) <= 0 || compareIso(date, maturity) >= 0) return
  const step = payout === "monthly" ? 1 : 3
  for (let n = step; n <= 120; n += step) {
    const mark = addMonths(periodStart, n)
    if (compareIso(mark, maturity) >= 0) return
    if (mark === date) {
      payAccrued(book, date, payout === "monthly" ? "pay-month" : "pay-quarter")
      return
    }
  }
}

function openBook(book: Book, input: SimulateInput, demandLike: boolean) {
  if (input.openingAmount > 0) deposit(book, input.startDate, input.openingAmount, "open")
  applyMoves(book, input, input.startDate, demandLike)
}

function applyMoves(book: Book, input: SimulateInput, date: string, demandLike: boolean) {
  for (const move of input.moves) {
    if (move.date !== date) continue
    if (move.kind === "in") deposit(book, date, move.amount, "deposit")
    else withdraw(book, input, date, move.amount, demandLike)
  }
}

function deposit(book: Book, date: string, amount: number, event: string) {
  book.lots.push({ date, amount, accrued: 0, paidTerm: 0, prepaidCovered: false })
  book.principalIn += amount
  note(book, date, event)
}

function withdraw(book: Book, input: SimulateInput, date: string, amount: number, demandLike: boolean) {
  const available = total(book)
  let take = Math.min(amount, available)
  if (take <= 0) return
  if (!demandLike && available - take > 0 && available - take < input.minBalance) take = available

  let left = take
  while (left > 0 && book.lots.length > 0) {
    const lot = book.lots[0]
    const slice = Math.min(left, lot.amount)
    if (!demandLike) {
      const share = slice === lot.amount || lot.amount === 0 ? lot.accrued : roundDong((lot.accrued * slice) / lot.amount)
      const claw = slice === lot.amount || lot.amount === 0 ? lot.paidTerm : roundDong((lot.paidTerm * slice) / lot.amount)
      lot.accrued -= share
      lot.paidTerm -= claw
      book.accrued -= share
      book.paid -= claw
      book.cashOut -= claw
      const demandPay = sliceDemandInterest(lot.date, date, slice, input.demandRate)
      book.paid += demandPay
      book.cashOut += slice + demandPay
    } else {
      book.cashOut += slice
    }
    lot.amount -= slice
    if (lot.amount === 0) book.lots.shift()
    left -= slice
  }
  book.principalOut += take
  note(book, date, demandLike ? "withdraw" : take === available ? "withdraw-all" : "withdraw-partial")
}

function sliceDemandInterest(from: string, to: string, amount: number, demandRate: number) {
  let sum = 0
  for (let date = from; compareIso(date, to) < 0; date = addDays(date, 1)) {
    sum += dailyInterest(amount, demandRate)
  }
  return sum
}

function payPrepaid(
  book: Book,
  input: SimulateInput,
  from: string,
  to: string,
  principal: number,
  cover: "opening" | "all",
) {
  const prepaid = sliceDemandInterest(from, to, principal, input.annualRate)
  book.paid += prepaid
  book.cashOut += prepaid
  if (cover === "all") {
    assignPaidTerm(book, prepaid)
    for (const lot of book.lots) lot.prepaidCovered = true
  } else if (input.openingAmount > 0 && book.lots[0]) {
    book.lots[0].prepaidCovered = true
    book.lots[0].paidTerm += prepaid
  }
  book.rows.push({
    date: from,
    events: ["prepaid"],
    balance: total(book),
    dailyInterest: 0,
    accruedInterest: book.accrued,
    paidInterest: book.paid,
    rate: input.annualRate,
  })
}

function assignPaidTerm(book: Book, amount: number) {
  const balance = total(book)
  if (amount === 0 || balance <= 0) return
  let assigned = 0
  book.lots.forEach((lot, index) => {
    const share = index === book.lots.length - 1 ? amount - assigned : roundDong((amount * lot.amount) / balance)
    lot.paidTerm += share
    assigned += share
  })
}

function payAccrued(book: Book, date: string, event: string) {
  const paidNow = book.accrued
  book.paid += paidNow
  book.cashOut += paidNow
  book.accrued = 0
  for (const lot of book.lots) {
    lot.paidTerm += lot.accrued
    lot.accrued = 0
  }
  book.rows.push({
    date,
    events: [event],
    balance: total(book),
    dailyInterest: 0,
    accruedInterest: 0,
    paidInterest: book.paid,
    rate: 0,
  })
}

function capitalize(book: Book, date: string) {
  const added = book.accrued
  if (added > 0) {
    book.lots.push({ date, amount: added, accrued: 0, paidTerm: 0, prepaidCovered: false })
  }
  book.paid += added
  book.accrued = 0
  for (const lot of book.lots) lot.accrued = 0
  book.rows.push({
    date,
    events: ["rollover-compound"],
    balance: total(book),
    dailyInterest: 0,
    accruedInterest: 0,
    paidInterest: book.paid,
    rate: 0,
  })
}

function closePrincipal(book: Book, date: string) {
  const amount = total(book)
  if (amount <= 0) return
  book.principalOut += amount
  book.cashOut += amount
  book.lots = []
  note(book, date, "close")
}

function creditLots(book: Book, interest: number, prepaidOnly = false) {
  const lots = prepaidOnly ? book.lots.filter((lot) => !lot.prepaidCovered) : book.lots
  if (interest === 0 || lots.length === 0) return
  const balance = lots.reduce((sum, lot) => sum + lot.amount, 0)
  if (balance <= 0) return
  let assigned = 0
  lots.forEach((lot, index) => {
    const share = index === lots.length - 1 ? interest - assigned : roundDong((interest * lot.amount) / balance)
    lot.accrued += share
    assigned += share
  })
}

function prepaidDailyBase(book: Book) {
  return book.lots.filter((lot) => !lot.prepaidCovered).reduce((sum, lot) => sum + lot.amount, 0)
}

function withEarlyClawback(demand: SimulateResult, preview: SimulateResult): SimulateResult {
  const claw = preview.interestPaid
  if (claw <= 0) return demand

  const payouts = new Map<string, { events: string[]; amount: number }>()
  let previousPaid = 0
  for (const row of preview.rows) {
    const delta = row.paidInterest - previousPaid
    previousPaid = row.paidInterest
    const events = row.events.filter((event) => event === "prepaid" || event === "pay-month" || event === "pay-quarter")
    if (events.length === 0 || delta <= 0) continue
    const current = payouts.get(row.date)
    payouts.set(row.date, {
      events: [...(current?.events ?? []), ...events],
      amount: (current?.amount ?? 0) + delta,
    })
  }

  let extraPaid = 0
  const lastDate = demand.rows.at(-1)?.date
  const rows = demand.rows.map((row) => {
    const hit = payouts.get(row.date)
    if (hit) extraPaid += hit.amount
    const events = [...row.events, ...(hit?.events ?? [])]
    let paidInterest = row.paidInterest + extraPaid
    if (row.date === lastDate) {
      events.push("clawback")
      paidInterest = demand.interestPaid
    }
    return { ...row, events: [...new Set(events)], paidInterest }
  })

  return { ...demand, rows }
}

function currentRate(input: SimulateInput, balance: number) {
  if (input.product === "ladder") return ladderRate(balance, input.ladder)
  return input.annualRate
}

function total(book: Book) {
  return book.lots.reduce((sum, lot) => sum + lot.amount, 0)
}

function emptyBook(): Book {
  return { lots: [], accrued: 0, paid: 0, cashOut: 0, principalIn: 0, principalOut: 0, rows: [] }
}

function note(book: Book, date: string, event: string) {
  book.rows.push({
    date,
    events: [event],
    balance: total(book),
    dailyInterest: 0,
    accruedInterest: book.accrued,
    paidInterest: book.paid,
    rate: 0,
  })
}

function stamp(book: Book, date: string, rate: number) {
  book.rows.push({
    date,
    events: [],
    balance: total(book),
    dailyInterest: 0,
    accruedInterest: book.accrued,
    paidInterest: book.paid,
    rate,
  })
}

function finish(book: Book, payout: Payout, firstMaturity: string | null, early: boolean): SimulateResult {
  const endingBalance = total(book)
  return {
    rows: compactRows(book.rows),
    principalIn: book.principalIn,
    principalOut: book.principalOut,
    interestPaid: book.paid,
    endingBalance,
    cashOnHand: book.cashOut + endingBalance + book.accrued,
    firstMaturity,
    earlySettlement: early,
    payout,
  }
}

function compactRows(rows: LedgerRow[]) {
  const grouped: LedgerRow[] = []
  for (const row of rows) {
    const last = grouped[grouped.length - 1]
    if (last && last.date === row.date) {
      last.events = [...last.events, ...row.events.filter((event) => !last.events.includes(event))]
      last.balance = row.balance
      if (row.dailyInterest) last.dailyInterest = row.dailyInterest
      last.accruedInterest = row.accruedInterest
      last.paidInterest = row.paidInterest
      if (row.rate) last.rate = row.rate
    } else {
      grouped.push({ ...row, events: [...row.events] })
    }
  }
  return grouped
}

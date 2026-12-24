export type ProductId =
  | "demand"
  | "termEnd"
  | "termPrepaid"
  | "termMonthly"
  | "termQuarterly"
  | "online"
  | "ladder"
  | "accumulate"
  | "compound"

export type Payout = "end" | "prepaid" | "monthly" | "quarterly"
export type Rollover = "none" | "principal" | "compound"
export type TermMonths = 0 | 1 | 3 | 6 | 12 | 18 | 24 | 36

export type LadderTier = { from: number; annualRate: number }

export type Pair = { vi: string; en: string }

export const TERM_OPTIONS: TermMonths[] = [0, 1, 3, 6, 12, 18, 24, 36]

export const MIN_BALANCE = 1_000_000

export const SAMPLE_DEMAND_RATE = 0.2

export const SAMPLE_LADDER: LadderTier[] = [
  { from: 0, annualRate: 4.5 },
  { from: 50_000_000, annualRate: 5 },
  { from: 200_000_000, annualRate: 5.5 },
]

const TERM_RATES: Record<Exclude<TermMonths, 0>, number> = {
  1: 3,
  3: 3.5,
  6: 4.5,
  12: 5.5,
  18: 5.7,
  24: 5.8,
  36: 6,
}

export const PRODUCTS: {
  id: ProductId
  name: Pair
  summary: Pair
  payout: Payout
  defaultTerm: TermMonths
  defaultRollover: Rollover
}[] = [
  {
    id: "demand",
    name: { vi: "Không kỳ hạn", en: "Demand deposit" },
    summary: {
      vi: "Gửi hoặc rút linh hoạt, lãi thấp, tính theo từng ngày còn số dư.",
      en: "Deposit or withdraw freely, lower sample rate, interest for each day a balance remains.",
    },
    payout: "end",
    defaultTerm: 0,
    defaultRollover: "none",
  },
  {
    id: "termEnd",
    name: { vi: "Có kỳ hạn, nhận lãi cuối kỳ", en: "Term, interest at maturity" },
    summary: {
      vi: "Giữ đến ngày đáo hạn thì nhận gốc và toàn bộ lãi kỳ.",
      en: "Hold to maturity, then receive principal and the period interest.",
    },
    payout: "end",
    defaultTerm: 12,
    defaultRollover: "none",
  },
  {
    id: "termPrepaid",
    name: { vi: "Có kỳ hạn, nhận lãi trước", en: "Term, prepaid interest" },
    summary: {
      vi: "Nhận lãi ngay lúc gửi. Đáo hạn nhận lại gốc. Rút sớm thì thu hồi lãi đã ứng.",
      en: "Interest is paid at the start. Principal returns at maturity. Early withdrawal claws back prepaid interest.",
    },
    payout: "prepaid",
    defaultTerm: 12,
    defaultRollover: "none",
  },
  {
    id: "termMonthly",
    name: { vi: "Có kỳ hạn, nhận lãi hàng tháng", en: "Term, monthly interest" },
    summary: {
      vi: "Mỗi tháng nhận lãi, gốc giữ nguyên đến đáo hạn.",
      en: "Interest is paid each month; principal stays until maturity.",
    },
    payout: "monthly",
    defaultTerm: 12,
    defaultRollover: "none",
  },
  {
    id: "termQuarterly",
    name: { vi: "Có kỳ hạn, nhận lãi hàng quý", en: "Term, quarterly interest" },
    summary: {
      vi: "Mỗi quý nhận lãi, gốc giữ nguyên đến đáo hạn.",
      en: "Interest is paid each quarter; principal stays until maturity.",
    },
    payout: "quarterly",
    defaultTerm: 12,
    defaultRollover: "none",
  },
  {
    id: "online",
    name: { vi: "Online", en: "Online" },
    summary: {
      vi: "Cùng cách tính với loại có kỳ hạn. Lãi mẫu cao hơn 0,2 điểm phần trăm.",
      en: "Same calculation as a term deposit. Sample rate is 0.2 percentage points higher.",
    },
    payout: "end",
    defaultTerm: 12,
    defaultRollover: "none",
  },
  {
    id: "ladder",
    name: { vi: "Bậc thang", en: "Tiered rate" },
    summary: {
      vi: "Lãi đổi theo số dư. Khi vượt bậc, lãi mới áp cho toàn bộ số dư.",
      en: "The rate changes with the balance. Crossing a tier applies the new rate to the whole balance.",
    },
    payout: "end",
    defaultTerm: 12,
    defaultRollover: "none",
  },
  {
    id: "accumulate",
    name: { vi: "Tích lũy / gửi góp", en: "Installment savings" },
    summary: {
      vi: "Nộp thêm bất kỳ ngày nào khi có tiền. Mỗi khoản tính theo số ngày thực.",
      en: "Add money on any day you have it. Each deposit earns for the actual days it stays.",
    },
    payout: "end",
    defaultTerm: 12,
    defaultRollover: "none",
  },
  {
    id: "compound",
    name: { vi: "Tái tục lãi kép", en: "Compound rollover" },
    summary: {
      vi: "Hết kỳ, nhập lãi vào gốc rồi sang kỳ mới.",
      en: "At maturity, interest joins principal and a new term begins.",
    },
    payout: "end",
    defaultTerm: 6,
    defaultRollover: "compound",
  },
]

export function productById(id: ProductId) {
  const found = PRODUCTS.find((item) => item.id === id)
  if (!found) throw new Error("bad-product")
  return found
}

export function payoutOf(product: ProductId, onlinePayout: Payout = "end"): Payout {
  if (product === "online") return onlinePayout
  return productById(product).payout
}

export function sampleRate(product: ProductId, term: TermMonths): number {
  if (product === "demand" || term === 0) return SAMPLE_DEMAND_RATE
  const base = TERM_RATES[term]
  if (product === "online") return roundSample(base + 0.2)
  if (product === "termPrepaid") return roundSample(base - 0.2)
  if (product === "termMonthly") return roundSample(base - 0.3)
  if (product === "termQuarterly") return roundSample(base - 0.2)
  if (product === "ladder") return SAMPLE_LADDER[0].annualRate
  if (product === "accumulate") return roundSample(base - 0.1)
  return base
}

function roundSample(value: number) {
  return Math.round(value * 10) / 10
}

export function ladderRate(balance: number, tiers: LadderTier[]): number {
  const ordered = [...tiers].sort((a, b) => a.from - b.from)
  let rate = ordered[0]?.annualRate ?? SAMPLE_LADDER[0].annualRate
  for (const tier of ordered) {
    if (balance >= tier.from) rate = tier.annualRate
  }
  return rate
}

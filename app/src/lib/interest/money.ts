export function roundDong(value: number): number {
  return Math.round(value)
}

export function dailyInterest(balance: number, annualPercent: number): number {
  if (balance <= 0 || annualPercent === 0) return 0
  return roundDong((balance * annualPercent) / 100 / 365)
}

export function formatDong(value: number, locale: "vi" | "en"): string {
  return new Intl.NumberFormat(locale === "en" ? "en-US" : "vi-VN").format(value)
}

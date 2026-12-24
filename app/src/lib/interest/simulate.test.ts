import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { addMonths, daysBetween } from "./dates.ts"
import { dailyInterest } from "./money.ts"
import { defaultInput, simulate } from "./simulate.ts"

describe("ngày tháng", () => {
  it("cộng tháng lịch, ngày 31 sang tháng ngắn lấy ngày cuối", () => {
    assert.equal(addMonths("2026-01-31", 1), "2026-02-28")
    assert.equal(addMonths("2024-01-31", 1), "2024-02-29")
  })
})

describe("gửi một lần đúng hạn", () => {
  it("10 ngày, 365000 đồng, 10%/năm", () => {
    const result = simulate(
      defaultInput({
        product: "termEnd",
        termMonths: 1,
        annualRate: 10,
        startDate: "2026-01-01",
        asOfDate: "2026-01-11",
        openingAmount: 365_000,
        settle: false,
      }),
    )
    const daily = dailyInterest(365_000, 10)
    assert.equal(daily, 100)
    assert.equal(result.rows.filter((row) => row.dailyInterest > 0).length, 10)
    const accrued = result.rows.at(-1)?.accruedInterest
    assert.equal(accrued, 1000)
  })

  it("giữ đủ một năm 365 ngày thì tất toán gốc cộng lãi đã làm tròn từng ngày", () => {
    const start = "2025-01-15"
    const end = "2026-01-15"
    assert.equal(daysBetween(start, end), 365)
    const result = simulate(
      defaultInput({
        product: "termEnd",
        termMonths: 12,
        annualRate: 6,
        startDate: start,
        asOfDate: end,
        openingAmount: 10_000_000,
        settle: true,
      }),
    )
    const daily = dailyInterest(10_000_000, 6)
    assert.equal(daily, 1644)
    assert.equal(result.interestPaid, 1644 * 365)
    assert.equal(result.endingBalance, 0)
    assert.equal(result.cashOnHand, 10_000_000 + 1644 * 365)
  })
})

describe("gửi góp lệch ngày", () => {
  it("nộp thêm giữa kỳ thì lãi ngày đổi theo số dư mới", () => {
    const result = simulate(
      defaultInput({
        product: "accumulate",
        termMonths: 1,
        annualRate: 10,
        startDate: "2026-01-01",
        asOfDate: "2026-01-11",
        openingAmount: 365_000,
        moves: [{ date: "2026-01-06", kind: "in", amount: 365_000 }],
        settle: false,
      }),
    )
    const first = dailyInterest(365_000, 10)
    const next = dailyInterest(730_000, 10)
    assert.equal(first, 100)
    assert.equal(next, 200)
    const accrued = result.rows.at(-1)?.accruedInterest
    assert.equal(accrued, first * 5 + next * 5)
  })
})

describe("rút trước hạn", () => {
  it("tất toán hết trước hạn thì áp lãi không kỳ hạn cả kỳ", () => {
    const result = simulate(
      defaultInput({
        product: "termEnd",
        termMonths: 12,
        annualRate: 10,
        demandRate: 1,
        startDate: "2026-01-01",
        asOfDate: "2026-01-11",
        openingAmount: 365_000,
        settle: true,
      }),
    )
    assert.equal(result.earlySettlement, true)
    assert.equal(result.interestPaid, dailyInterest(365_000, 1) * 10)
    assert.equal(result.cashOnHand, 365_000 + 100)
  })
})

describe("tái tục hai kỳ", () => {
  it("nhập lãi vào gốc rồi tính kỳ mới trên số dư lớn hơn", () => {
    const start = "2026-01-01"
    const firstEnd = addMonths(start, 1)
    const secondEnd = addMonths(firstEnd, 1)
    assert.equal(firstEnd, "2026-02-01")
    assert.equal(secondEnd, "2026-03-01")
    const result = simulate(
      defaultInput({
        product: "compound",
        termMonths: 1,
        annualRate: 10,
        startDate: start,
        asOfDate: secondEnd,
        openingAmount: 365_000,
        rollover: "compound",
        rolloverTimes: 1,
        settle: true,
      }),
    )
    const daily1 = dailyInterest(365_000, 10)
    const interest1 = daily1 * daysBetween(start, firstEnd)
    const principal2 = 365_000 + interest1
    const daily2 = dailyInterest(principal2, 10)
    const interest2 = daily2 * daysBetween(firstEnd, secondEnd)
    assert.equal(result.interestPaid, interest1 + interest2)
    assert.equal(result.cashOnHand, principal2 + interest2)
  })
})

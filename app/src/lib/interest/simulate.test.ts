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
    assert.ok(result.rows.some((row) => row.events.includes("rollover-compound")))
  })

  it("tái tục chỉ gốc thì trả lãi ra và giữ nguyên gốc sang kỳ mới", () => {
    const start = "2026-01-01"
    const firstEnd = addMonths(start, 1)
    const secondEnd = addMonths(firstEnd, 1)
    const result = simulate(
      defaultInput({
        product: "termEnd",
        termMonths: 1,
        annualRate: 10,
        startDate: start,
        asOfDate: secondEnd,
        openingAmount: 365_000,
        rollover: "principal",
        rolloverTimes: 1,
        settle: true,
      }),
    )
    const interest1 = dailyInterest(365_000, 10) * daysBetween(start, firstEnd)
    const interest2 = dailyInterest(365_000, 10) * daysBetween(firstEnd, secondEnd)
    assert.equal(result.interestPaid, interest1 + interest2)
    assert.equal(result.cashOnHand, 365_000 + interest1 + interest2)
    assert.ok(result.rows.some((row) => row.events.includes("rollover-principal")))
  })

  it("ngày đáo hạn mà chưa tất toán thì mở kỳ mới và tính lãi ngày gửi kỳ mới", () => {
    const start = "2026-01-01"
    const firstEnd = addMonths(start, 1)
    const result = simulate(
      defaultInput({
        product: "compound",
        termMonths: 1,
        annualRate: 10,
        startDate: start,
        asOfDate: firstEnd,
        openingAmount: 365_000,
        rollover: "compound",
        rolloverTimes: 1,
        settle: false,
      }),
    )
    const interest1 = dailyInterest(365_000, 10) * daysBetween(start, firstEnd)
    const principal2 = 365_000 + interest1
    const daily2 = dailyInterest(principal2, 10)
    assert.ok(result.rows.some((row) => row.events.includes("rollover-compound")))
    assert.equal(result.endingBalance, principal2)
    assert.equal(result.rows.at(-1)?.dailyInterest, daily2)
  })
})

describe("rút một phần và bậc thang", () => {
  it("phần rút nhận lãi không kỳ hạn, phần còn lại giữ lãi kỳ hạn", () => {
    const result = simulate(
      defaultInput({
        product: "termEnd",
        termMonths: 1,
        annualRate: 10,
        demandRate: 1,
        startDate: "2026-01-01",
        asOfDate: "2026-02-01",
        openingAmount: 10_000_000,
        moves: [{ date: "2026-01-11", kind: "out", amount: 2_000_000 }],
        settle: true,
      }),
    )
    assert.ok(result.rows.some((row) => row.events.includes("withdraw-partial")))
    assert.equal(result.endingBalance, 0)
    const withdrawnDemand = dailyInterest(2_000_000, 1) * 10
    const keptTerm = dailyInterest(8_000_000, 10) * 31
    assert.equal(result.interestPaid, withdrawnDemand + keptTerm)
  })

  it("khi số dư vượt bậc thì lãi mới áp cho toàn bộ số dư", () => {
    const result = simulate(
      defaultInput({
        product: "ladder",
        termMonths: 1,
        startDate: "2026-01-01",
        asOfDate: "2026-01-06",
        openingAmount: 10_000_000,
        moves: [{ date: "2026-01-03", kind: "in", amount: 50_000_000 }],
        settle: false,
        ladder: [
          { from: 0, annualRate: 4.5 },
          { from: 50_000_000, annualRate: 5 },
        ],
      }),
    )
    const before = result.rows.find((row) => row.date === "2026-01-02")
    const after = result.rows.find((row) => row.date === "2026-01-03")
    assert.equal(before?.rate, 4.5)
    assert.equal(after?.rate, 5)
    assert.equal(after?.dailyInterest, dailyInterest(60_000_000, 5))
  })
})

describe("nhận lãi trước và thu hồi", () => {
  it("lãi ứng bằng tổng lãi ngày đã làm tròn tới đáo hạn", () => {
    const start = "2026-01-01"
    const end = addMonths(start, 1)
    const result = simulate(
      defaultInput({
        product: "termPrepaid",
        termMonths: 1,
        annualRate: 5.5,
        startDate: start,
        asOfDate: end,
        openingAmount: 1_000_000,
        settle: true,
      }),
    )
    const daily = dailyInterest(1_000_000, 5.5)
    assert.equal(result.rows.find((row) => row.events.includes("prepaid"))?.paidInterest, daily * daysBetween(start, end))
    assert.equal(result.interestPaid, daily * daysBetween(start, end))
  })

  it("gửi thêm đúng ngày mở sổ thì khoản đó tính lãi ngày, không ứng trước", () => {
    const start = "2026-01-01"
    const end = addMonths(start, 1)
    const result = simulate(
      defaultInput({
        product: "termPrepaid",
        termMonths: 1,
        annualRate: 10,
        startDate: start,
        asOfDate: end,
        openingAmount: 365_000,
        moves: [{ date: start, kind: "in", amount: 365_000 }],
        settle: true,
      }),
    )
    const days = daysBetween(start, end)
    assert.equal(result.interestPaid, dailyInterest(365_000, 10) * days * 2)
  })

  it("tất toán sớm loại nhận lãi trước thì hiện lãi ứng rồi thu hồi, còn lại lãi không kỳ hạn", () => {
    const result = simulate(
      defaultInput({
        product: "termPrepaid",
        termMonths: 1,
        annualRate: 10,
        demandRate: 1,
        startDate: "2026-01-01",
        asOfDate: "2026-01-11",
        openingAmount: 365_000,
        settle: true,
      }),
    )
    assert.equal(result.earlySettlement, true)
    assert.ok(result.rows.some((row) => row.events.includes("prepaid")))
    assert.ok(result.rows.some((row) => row.events.includes("clawback")))
    assert.equal(result.interestPaid, dailyInterest(365_000, 1) * 10)
    assert.equal(result.cashOnHand, 365_000 + 100)
  })

  it("rút một phần sau khi trả lãi tháng thì thu hồi lãi kỳ hạn trên phần rút", () => {
    const result = simulate(
      defaultInput({
        product: "termMonthly",
        termMonths: 12,
        annualRate: 10,
        demandRate: 1,
        startDate: "2026-01-01",
        asOfDate: "2026-02-11",
        openingAmount: 10_000_000,
        moves: [{ date: "2026-02-11", kind: "out", amount: 2_000_000 }],
        settle: false,
      }),
    )
    const monthly = dailyInterest(10_000_000, 10) * 31
    const claw = roundShare(monthly, 2_000_000, 10_000_000)
    const demandPay = dailyInterest(2_000_000, 1) * 41
    assert.ok(result.rows.some((row) => row.events.includes("pay-month")))
    assert.ok(result.rows.some((row) => row.events.includes("withdraw-partial")))
    assert.equal(result.interestPaid, monthly - claw + demandPay)
    assert.equal(result.endingBalance, 8_000_000)
  })
})

function roundShare(amount: number, slice: number, balance: number) {
  return Math.round((amount * slice) / balance)
}

describe("năm nhuận", () => {
  it("kỳ đi qua 29/2 vẫn cộng đủ ngày thực", () => {
    const start = "2024-01-01"
    const end = "2025-01-01"
    assert.equal(daysBetween(start, end), 366)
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
    assert.equal(result.rows.filter((row) => row.dailyInterest > 0).length, 366)
    assert.equal(result.interestPaid, dailyInterest(10_000_000, 6) * 366)
  })
})

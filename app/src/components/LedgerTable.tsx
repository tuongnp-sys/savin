import { copy, eventCopy } from "../lib/copy"
import { formatDong } from "../lib/interest/money"
import type { LedgerRow } from "../lib/interest/simulate"
import { useLocale } from "../lib/locale"
import { EventMark } from "./EventMark"
import { CopyText, pairText } from "./LangText"

export function LedgerTable({ rows }: { rows: LedgerRow[] }) {
  const { mode } = useLocale()
  const locale = mode === "en" ? "en" : "vi"
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th><CopyText pair={copy.colDate} /></th>
            <th><CopyText pair={copy.colEvent} /></th>
            <th><CopyText pair={copy.colBalance} /></th>
            <th><CopyText pair={copy.colDaily} /></th>
            <th><CopyText pair={copy.colAccrued} /></th>
            <th><CopyText pair={copy.colPaid} /></th>
            <th><CopyText pair={copy.colRate} /></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={`${row.date}-${index}`}>
              <td>{row.date}</td>
              <td className="event-cell">
                {row.events.length
                  ? row.events.map((event) => (
                      <span key={event} className="event-chip">
                        <EventMark event={event} />
                        {pairText(eventCopy[event] ?? { vi: event, en: event }, mode)}
                      </span>
                    ))
                  : "—"}
              </td>
              <td>{formatDong(row.balance, locale)}</td>
              <td>{formatDong(row.dailyInterest, locale)}</td>
              <td>{formatDong(row.accruedInterest, locale)}</td>
              <td>{formatDong(row.paidInterest, locale)}</td>
              <td>{row.rate ? `${row.rate}%` : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

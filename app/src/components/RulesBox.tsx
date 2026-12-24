import { copy } from "../lib/copy"
import { CopyText } from "./LangText"

const rules = [
  copy.ruleYear,
  copy.ruleDays,
  copy.ruleOrder,
  copy.ruleEarly,
  copy.rulePartial,
  copy.ruleLadder,
  copy.ruleRoll,
]

export function RulesBox() {
  return (
    <section className="rules">
      <h2>
        <CopyText pair={copy.rulesTitle} stack />
      </h2>
      <ul>
        {rules.map((rule) => (
          <li key={rule.vi}>
            <CopyText pair={rule} stack />
          </li>
        ))}
      </ul>
    </section>
  )
}

import { copy } from "../lib/copy"
import { CopyText } from "./LangText"

export function Disclaimer() {
  return (
    <p className="note">
      <CopyText pair={copy.disclaimer} stack />
    </p>
  )
}

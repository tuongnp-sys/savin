import { useState } from "react"
import { copy } from "../lib/copy"
import { useLocale } from "../lib/locale"
import { CopyText, pairText } from "./LangText"

export function PasswordField({
  value,
  onChange,
  autoComplete,
  minLength,
}: {
  value: string
  onChange: (value: string) => void
  autoComplete: "current-password" | "new-password"
  minLength?: number
}) {
  const { mode } = useLocale()
  const [visible, setVisible] = useState(false)
  const label = visible ? copy.hidePassword : copy.showPassword

  return (
    <label>
      <CopyText pair={copy.password} stack />
      <span className="password-field">
        <input
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required
          minLength={minLength}
        />
        <button
          type="button"
          className="password-toggle"
          aria-label={pairText(label, mode)}
          aria-pressed={visible}
          onClick={() => setVisible((open) => !open)}
        >
          {visible ? (
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path
                fill="currentColor"
                d="M3.3 2.2 2.2 3.3l3.1 3.1C3.7 7.6 2.4 9.5 1.5 12c1.7 4.4 5.8 7.5 10.5 7.5 1.8 0 3.5-.4 5-1.2l3.7 3.7 1.1-1.1L3.3 2.2ZM12 17.5c-3.6 0-6.8-2.3-8.3-5.5.6-1.4 1.6-2.6 2.8-3.6l1.7 1.7A4 4 0 0 0 12 16a4 4 0 0 0 1.5-.3l1.5 1.5c-.9.2-1.9.3-3 .3Zm8.3-5.5c-.4.9-1 1.7-1.6 2.4l1.4 1.4c1-1.1 1.8-2.4 2.4-3.8-1.7-4.4-5.8-7.5-10.5-7.5-1.1 0-2.1.2-3.1.5l1.6 1.6c.5-.1 1-.1 1.5-.1 3.6 0 6.8 2.3 8.3 5.5ZM12 8a4 4 0 0 1 4 4c0 .4-.1.8-.2 1.1l-5-5c.4-.1.8-.1 1.2-.1Z"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 5.5C7.3 5.5 3.2 8.6 1.5 13c1.7 4.4 5.8 7.5 10.5 7.5s8.8-3.1 10.5-7.5C20.8 8.6 16.7 5.5 12 5.5Zm0 12.5a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
              />
            </svg>
          )}
        </button>
      </span>
    </label>
  )
}

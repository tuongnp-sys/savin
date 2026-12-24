export function AuthAvatar({ label }: { label: string }) {
  return (
    <div className="auth-avatar" aria-hidden="true" title={label}>
      <svg viewBox="0 0 72 72" width="72" height="72">
        <circle cx="36" cy="36" r="36" fill="#1c4a3a" />
        <circle cx="36" cy="36" r="33" fill="none" stroke="#e4c07a" strokeWidth="2" />
        <circle cx="36" cy="28" r="11" fill="#e4c07a" />
        <path d="M16 58c3.6-11.2 11.4-16.6 20-16.6S52.4 46.8 56 58" fill="#e4c07a" />
      </svg>
    </div>
  )
}

export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg className="brand-mark" viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <circle cx="32" cy="32" r="22" fill="none" stroke="#e4c07a" strokeWidth="4" />
      <path d="M32 18v28M22 26h20M22 38h20" stroke="#f4ecdf" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  )
}

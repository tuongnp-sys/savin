import type { ProductId } from "../lib/interest/products"

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
}

export function ProductIcon({ product }: { product: ProductId }) {
  return (
    <span className="product-icon" aria-hidden="true">
      <svg viewBox="0 0 32 32" width="28" height="28">
        {product === "demand" && (
          <>
            <path d="M7 25V11l9-5 9 5v14" {...stroke} />
            <path d="M13 25v-8h6v8" {...stroke} />
          </>
        )}
        {product === "termEnd" && (
          <>
            <rect x="6" y="8" width="20" height="18" rx="2" {...stroke} />
            <path d="M6 13h20M11 6v4M21 6v4" {...stroke} />
            <path d="M12 20h8" {...stroke} />
          </>
        )}
        {product === "termPrepaid" && (
          <>
            <circle cx="13" cy="16" r="7" {...stroke} />
            <path d="M20 16h7M24 12l4 4-4 4" {...stroke} />
          </>
        )}
        {product === "termMonthly" && (
          <>
            <rect x="6" y="8" width="20" height="18" rx="2" {...stroke} />
            <path d="M6 13h20M11 6v4M21 6v4" {...stroke} />
            <circle cx="16" cy="20" r="2.2" fill="currentColor" />
          </>
        )}
        {product === "termQuarterly" && (
          <>
            <rect x="6" y="8" width="20" height="18" rx="2" {...stroke} />
            <path d="M6 13h20M11 6v4M21 6v4" {...stroke} />
            <circle cx="11.5" cy="20" r="1.5" fill="currentColor" />
            <circle cx="16" cy="20" r="1.5" fill="currentColor" />
            <circle cx="20.5" cy="20" r="1.5" fill="currentColor" />
          </>
        )}
        {product === "online" && (
          <>
            <rect x="5" y="7" width="22" height="15" rx="2" {...stroke} />
            <path d="M12 26h8M16 22v4" {...stroke} />
          </>
        )}
        {product === "ladder" && (
          <path d="M6 24h6v-5h6v-5h6v-5h4" {...stroke} />
        )}
        {product === "accumulate" && (
          <>
            <path d="M8 22h16" {...stroke} />
            <path d="M10 18h12" {...stroke} />
            <path d="M12 14h8" {...stroke} />
            <path d="M16 8v4M14 10h4" {...stroke} />
          </>
        )}
        {product === "compound" && (
          <>
            <path d="M23 12a8 8 0 1 0 1.2 8" {...stroke} />
            <path d="M23 7v6h-6" {...stroke} />
          </>
        )}
      </svg>
    </span>
  )
}

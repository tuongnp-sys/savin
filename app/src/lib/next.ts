export function safeNext(value: string | null) {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("://")) return "/"
  return value
}

export function withNext(path: string, next: string) {
  if (!next || next === "/") return path
  return `${path}?next=${encodeURIComponent(next)}`
}

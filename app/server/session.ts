import { createHmac, timingSafeEqual } from "node:crypto"

const COOKIE = "savin_session"
const MAX_AGE = 60 * 60 * 24 * 30

export type SessionPayload = { sub: string; exp: number }

function secret() {
  const value = process.env.SESSION_SECRET?.trim()
  if (value) return value
  if (process.env.VERCEL === "1") throw new Error("config")
  return "savin-local-dev-secret"
}

function sign(body: string) {
  return createHmac("sha256", secret()).update(body).digest("base64url")
}

export function readSession(cookieHeader: string | undefined): SessionPayload | null {
  if (!cookieHeader) return null
  const pair = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE}=`))
  if (!pair) return null
  const token = decodeURIComponent(pair.slice(COOKIE.length + 1))
  const dot = token.lastIndexOf(".")
  if (dot <= 0) return null
  const body = token.slice(0, dot)
  const signature = token.slice(dot + 1)
  const expected = sign(body)
  const left = Buffer.from(signature)
  const right = Buffer.from(expected)
  if (left.length !== right.length || !timingSafeEqual(left, right)) return null
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as SessionPayload
    if (!payload.sub || payload.exp < Date.now()) return null
    return payload
  } catch {
    return null
  }
}

export function sessionCookie(userId: string) {
  const payload: SessionPayload = { sub: userId, exp: Date.now() + MAX_AGE * 1000 }
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url")
  const token = `${body}.${sign(body)}`
  const secure = process.env.VERCEL === "1" ? "; Secure" : ""
  return `${COOKIE}=${token}; HttpOnly; Path=/; Max-Age=${MAX_AGE}; SameSite=Lax${secure}`
}

export function clearCookie() {
  const secure = process.env.VERCEL === "1" ? "; Secure" : ""
  return `${COOKIE}=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax${secure}`
}

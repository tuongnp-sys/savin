import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto"
import { promisify } from "node:util"

const scryptAsync = promisify(scrypt)

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("base64url")
  const hash = (await scryptAsync(password, salt, 64)) as Buffer
  return `scrypt$${salt}$${hash.toString("base64url")}`
}

export async function verifyPassword(password: string, stored: string) {
  const [scheme, salt, hash] = stored.split("$")
  if (scheme !== "scrypt" || !salt || !hash) return false
  const next = (await scryptAsync(password, salt, 64)) as Buffer
  const previous = Buffer.from(hash, "base64url")
  if (next.length !== previous.length) return false
  return timingSafeEqual(next, previous)
}

export function sameSecret(left: string, right: string) {
  const a = createHash("sha256").update(left).digest()
  const b = createHash("sha256").update(right).digest()
  return timingSafeEqual(a, b)
}

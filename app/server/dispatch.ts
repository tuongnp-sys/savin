import { randomUUID } from "node:crypto"
import { hashPassword, verifyPassword } from "./password.ts"
import { clearCookie, readSession, sessionCookie } from "./session.ts"
import {
  deleteScenario,
  findUserByEmail,
  findUserById,
  insertScenario,
  insertUser,
  listScenarios,
} from "./store.ts"

export type Result = { status: number; body: unknown; cookies?: string[] }

function objectOf(value: unknown) {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : {}
}

function emailOf(value: unknown) {
  if (typeof value !== "string") return null
  const email = value.trim().toLowerCase()
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null
  return email
}

function passwordOf(value: unknown) {
  if (typeof value !== "string" || value.length < 8 || value.length > 200) return null
  return value
}

async function actor(cookie: string | undefined) {
  const session = readSession(cookie)
  if (!session) return null
  return findUserById(session.sub)
}

function publicUser(user: { id: string; email: string }) {
  return { id: user.id, email: user.email }
}

export async function dispatch(
  route: string,
  input: { cookie?: string; body?: unknown; url: string },
): Promise<Result> {
  if (route === "me") {
    const user = await actor(input.cookie)
    return { status: 200, body: { user: user ? publicUser(user) : null } }
  }

  if (route === "register") {
    const email = emailOf(objectOf(input.body).email)
    const password = passwordOf(objectOf(input.body).password)
    if (!email || !password) return { status: 400, body: { error: "invalid" } }
    const user = { id: randomUUID(), email, passwordHash: await hashPassword(password) }
    const created = await insertUser(user)
    if (!created) return { status: 409, body: { error: "exists" } }
    return { status: 200, body: { user: publicUser(user) }, cookies: [sessionCookie(user.id)] }
  }

  if (route === "login") {
    const email = emailOf(objectOf(input.body).email)
    const password = passwordOf(objectOf(input.body).password)
    if (!email || !password) return { status: 400, body: { error: "invalid" } }
    const user = await findUserByEmail(email)
    if (!user || !(await verifyPassword(password, user.passwordHash))) {
      return { status: 401, body: { error: "invalid" } }
    }
    return { status: 200, body: { user: publicUser(user) }, cookies: [sessionCookie(user.id)] }
  }

  if (route === "logout") {
    return { status: 200, body: { ok: true }, cookies: [clearCookie()] }
  }

  if (route === "scenarios.get") {
    const user = await actor(input.cookie)
    if (!user) return { status: 401, body: { error: "auth" } }
    const scenarios = await listScenarios(user.id)
    return {
      status: 200,
      body: {
        scenarios: scenarios.map((item) => ({
          id: item.id,
          name: item.name,
          createdAt: item.createdAt,
          payload: item.payload,
        })),
      },
    }
  }

  if (route === "scenarios.post") {
    const user = await actor(input.cookie)
    if (!user) return { status: 401, body: { error: "auth" } }
    const body = objectOf(input.body)
    const name = typeof body.name === "string" ? body.name.trim() : ""
    if (!name || name.length > 80 || body.payload == null) return { status: 400, body: { error: "invalid" } }
    const scenario = {
      id: randomUUID(),
      userId: user.id,
      name,
      createdAt: new Date().toISOString(),
      payload: body.payload,
    }
    await insertScenario(scenario)
    return { status: 200, body: { scenario: { id: scenario.id, name: scenario.name, createdAt: scenario.createdAt, payload: scenario.payload } } }
  }

  if (route === "scenarios.delete") {
    const user = await actor(input.cookie)
    if (!user) return { status: 401, body: { error: "auth" } }
    const id = new URL(input.url, "http://local").searchParams.get("id")
    if (!id) return { status: 400, body: { error: "invalid" } }
    const removed = await deleteScenario(user.id, id)
    return removed ? { status: 200, body: { ok: true } } : { status: 404, body: { error: "missing" } }
  }

  return { status: 404, body: { error: "missing" } }
}

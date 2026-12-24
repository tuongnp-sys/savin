import { randomBytes, randomUUID } from "node:crypto"
import { hashPassword, sameSecret, verifyPassword } from "./password.js"
import { clearCookie, readSession, sessionCookie } from "./session.js"
import {
  adminEmail,
  adminOverview,
  adminPassword,
  deleteAnyScenario,
  deleteScenario,
  deleteUser,
  findUserByEmail,
  findUserById,
  insertScenario,
  insertUser,
  listAdminScenarios,
  listAdminUsers,
  listScenarios,
  setUserRole,
  type StoredUser,
  type UserRole,
} from "./store.js"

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

function idOf(value: unknown) {
  if (typeof value !== "string" || !/^[0-9a-f-]{36}$/i.test(value)) return null
  return value
}

async function actor(cookie: string | undefined) {
  const session = readSession(cookie)
  if (!session) return null
  return findUserById(session.sub)
}

async function requireAdmin(cookie: string | undefined): Promise<StoredUser | Result> {
  const user = await actor(cookie)
  if (!user || user.role !== "admin") return { status: 401, body: { error: "forbidden" } }
  return user
}

function isResult(value: StoredUser | Result): value is Result {
  return "status" in value
}

function publicUser(user: { id: string; email: string; role: UserRole }) {
  return { id: user.id, email: user.email, role: user.role }
}

async function adminAccount() {
  const email = adminEmail()
  const existing = await findUserByEmail(email)
  if (existing) return existing
  const user: StoredUser = {
    id: randomUUID(),
    email,
    passwordHash: await hashPassword(randomBytes(24).toString("base64url")),
    role: "admin",
    createdAt: new Date().toISOString(),
  }
  const created = await insertUser(user)
  if (created) return (await findUserById(user.id)) ?? user
  return (await findUserByEmail(email)) ?? user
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
    if (email === adminEmail()) return { status: 403, body: { error: "reserved" } }
    const user: StoredUser = {
      id: randomUUID(),
      email,
      passwordHash: await hashPassword(password),
      role: "user",
      createdAt: new Date().toISOString(),
    }
    const created = await insertUser(user)
    if (!created) return { status: 409, body: { error: "exists" } }
    const saved = (await findUserById(user.id)) ?? user
    return { status: 200, body: { user: publicUser(saved) }, cookies: [sessionCookie(saved.id)] }
  }

  if (route === "login") {
    const email = emailOf(objectOf(input.body).email)
    const password = passwordOf(objectOf(input.body).password)
    if (!email || !password) return { status: 400, body: { error: "invalid" } }
    if (email === adminEmail()) {
      const expected = adminPassword()
      if (expected.length < 8 || !sameSecret(password, expected)) {
        return { status: 401, body: { error: "invalid" } }
      }
      const admin = await adminAccount()
      return { status: 200, body: { user: publicUser({ ...admin, role: "admin" }) }, cookies: [sessionCookie(admin.id)] }
    }
    const user = await findUserByEmail(email)
    if (!user || user.email === adminEmail() || !(await verifyPassword(password, user.passwordHash))) {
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
    return {
      status: 200,
      body: { scenario: { id: scenario.id, name: scenario.name, createdAt: scenario.createdAt, payload: scenario.payload } },
    }
  }

  if (route === "scenarios.delete") {
    const user = await actor(input.cookie)
    if (!user) return { status: 401, body: { error: "auth" } }
    const id = new URL(input.url, "http://local").searchParams.get("id")
    if (!id) return { status: 400, body: { error: "invalid" } }
    const removed = await deleteScenario(user.id, id)
    return removed ? { status: 200, body: { ok: true } } : { status: 404, body: { error: "missing" } }
  }

  if (route === "admin.overview") {
    const admin = await requireAdmin(input.cookie)
    if (isResult(admin)) return admin
    return { status: 200, body: await adminOverview() }
  }

  if (route === "admin.users.get") {
    const admin = await requireAdmin(input.cookie)
    if (isResult(admin)) return admin
    return { status: 200, body: { users: await listAdminUsers() } }
  }

  if (route === "admin.users.patch") {
    const admin = await requireAdmin(input.cookie)
    if (isResult(admin)) return admin
    const body = objectOf(input.body)
    const id = idOf(body.id)
    const role = body.role === "admin" || body.role === "user" ? body.role : null
    if (!id || !role) return { status: 400, body: { error: "invalid" } }
    if (id === admin.id && role !== "admin") return { status: 400, body: { error: "self" } }
    const target = await findUserById(id)
    if (!target) return { status: 404, body: { error: "missing" } }
    await setUserRole(id, role)
    return { status: 200, body: { ok: true } }
  }

  if (route === "admin.users.delete") {
    const admin = await requireAdmin(input.cookie)
    if (isResult(admin)) return admin
    const id = idOf(new URL(input.url, "http://local").searchParams.get("id"))
    if (!id) return { status: 400, body: { error: "invalid" } }
    if (id === admin.id) return { status: 400, body: { error: "self" } }
    const removed = await deleteUser(id)
    return removed ? { status: 200, body: { ok: true } } : { status: 404, body: { error: "missing" } }
  }

  if (route === "admin.scenarios.get") {
    const admin = await requireAdmin(input.cookie)
    if (isResult(admin)) return admin
    return { status: 200, body: { scenarios: await listAdminScenarios() } }
  }

  if (route === "admin.scenarios.delete") {
    const admin = await requireAdmin(input.cookie)
    if (isResult(admin)) return admin
    const id = idOf(new URL(input.url, "http://local").searchParams.get("id"))
    if (!id) return { status: 400, body: { error: "invalid" } }
    const removed = await deleteAnyScenario(id)
    return removed ? { status: 200, body: { ok: true } } : { status: 404, body: { error: "missing" } }
  }

  return { status: 404, body: { error: "missing" } }
}

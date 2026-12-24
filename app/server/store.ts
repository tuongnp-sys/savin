import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { hasDatabase, ready, sql } from "./db.js"

export type UserRole = "admin" | "user"

export type StoredUser = {
  id: string
  email: string
  passwordHash: string
  role: UserRole
  createdAt: string
}

export type StoredScenario = {
  id: string
  userId: string
  name: string
  createdAt: string
  payload: unknown
}

export type AdminUserRow = {
  id: string
  email: string
  role: UserRole
  createdAt: string
  scenarioCount: number
}

export type AdminScenarioRow = {
  id: string
  userId: string
  email: string
  name: string
  createdAt: string
}

type StoreData = {
  users: StoredUser[]
  scenarios: StoredScenario[]
}

const file = path.join(process.cwd(), "data", "store.json")

export function adminEmail() {
  return (process.env.ADMIN_EMAIL || "tuongnp@gmail.com").trim().toLowerCase()
}

export function adminPassword() {
  return process.env.ADMIN_PASSWORD?.trim() ?? ""
}

function asRole(value: unknown): UserRole {
  return value === "admin" ? "admin" : "user"
}

async function load(): Promise<StoreData> {
  try {
    const raw = await readFile(file, "utf8")
    const parsed = JSON.parse(raw) as StoreData
    return {
      users: Array.isArray(parsed.users)
        ? parsed.users.map((user) => ({
            ...user,
            role: asRole(user.role),
            createdAt: user.createdAt || new Date().toISOString(),
          }))
        : [],
      scenarios: Array.isArray(parsed.scenarios) ? parsed.scenarios : [],
    }
  } catch {
    return { users: [], scenarios: [] }
  }
}

async function save(data: StoreData) {
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, JSON.stringify(data, null, 2), "utf8")
}

function asUser(row: Record<string, unknown> | undefined): StoredUser | null {
  if (!row) return null
  return {
    id: String(row.id),
    email: String(row.email),
    passwordHash: String(row.password_hash),
    role: asRole(row.role),
    createdAt: row.created_at ? new Date(String(row.created_at)).toISOString() : new Date().toISOString(),
  }
}

function asScenario(row: Record<string, unknown>): StoredScenario {
  return {
    id: String(row.id),
    userId: String(row.user_id),
    name: String(row.name),
    createdAt: new Date(String(row.created_at)).toISOString(),
    payload: row.payload,
  }
}

export async function ensureAdmin(user: StoredUser) {
  if (user.email !== adminEmail() || user.role === "admin") return user
  await setUserRole(user.id, "admin")
  return { ...user, role: "admin" as const }
}

export async function findUserByEmail(email: string) {
  if (hasDatabase()) {
    await ready()
    const rows = await sql()`select id, email, password_hash, role, created_at from users where email = ${email}`
    const user = asUser(rows[0])
    return user ? ensureAdmin(user) : null
  }
  const data = await load()
  const user = data.users.find((item) => item.email === email) ?? null
  return user ? ensureAdmin(user) : null
}

export async function findUserById(id: string) {
  if (hasDatabase()) {
    await ready()
    const rows = await sql()`select id, email, password_hash, role, created_at from users where id = ${id}`
    const user = asUser(rows[0])
    return user ? ensureAdmin(user) : null
  }
  const data = await load()
  const user = data.users.find((item) => item.id === id) ?? null
  return user ? ensureAdmin(user) : null
}

export async function insertUser(user: StoredUser) {
  const role: UserRole = user.email === adminEmail() ? "admin" : user.role
  const next = { ...user, role }
  if (hasDatabase()) {
    await ready()
    try {
      await sql()`insert into users (id, email, password_hash, role) values (${next.id}, ${next.email}, ${next.passwordHash}, ${next.role})`
      return true
    } catch (error) {
      if (String(error).toLowerCase().includes("unique") || String(error).includes("23505")) return false
      throw error
    }
  }
  const data = await load()
  if (data.users.some((item) => item.email === next.email)) return false
  data.users.push(next)
  await save(data)
  return true
}

export async function listScenarios(userId: string) {
  if (hasDatabase()) {
    await ready()
    const rows = await sql()`select id, user_id, name, payload, created_at from scenarios where user_id = ${userId} order by created_at desc`
    return rows.map(asScenario)
  }
  const data = await load()
  return data.scenarios.filter((item) => item.userId === userId)
}

export async function insertScenario(scenario: StoredScenario) {
  if (hasDatabase()) {
    await ready()
    await sql()`insert into scenarios (id, user_id, name, payload, created_at)
      values (${scenario.id}, ${scenario.userId}, ${scenario.name}, ${JSON.stringify(scenario.payload)}, ${scenario.createdAt})`
    return
  }
  const data = await load()
  data.scenarios.unshift(scenario)
  await save(data)
}

export async function deleteScenario(userId: string, id: string) {
  if (hasDatabase()) {
    await ready()
    const rows = await sql()`delete from scenarios where user_id = ${userId} and id = ${id} returning id`
    return rows.length > 0
  }
  const data = await load()
  const next = data.scenarios.filter((item) => !(item.userId === userId && item.id === id))
  if (next.length === data.scenarios.length) return false
  data.scenarios = next
  await save(data)
  return true
}

export async function adminOverview() {
  if (hasDatabase()) {
    await ready()
    const users = await sql()`select count(*)::int as n from users`
    const admins = await sql()`select count(*)::int as n from users where role = 'admin'`
    const scenarios = await sql()`select count(*)::int as n from scenarios`
    return {
      users: Number(users[0]?.n ?? 0),
      admins: Number(admins[0]?.n ?? 0),
      scenarios: Number(scenarios[0]?.n ?? 0),
      database: true,
    }
  }
  const data = await load()
  return {
    users: data.users.length,
    admins: data.users.filter((user) => user.role === "admin" || user.email === adminEmail()).length,
    scenarios: data.scenarios.length,
    database: false,
  }
}

export async function listAdminUsers(): Promise<AdminUserRow[]> {
  if (hasDatabase()) {
    await ready()
    const rows = await sql()`select u.id, u.email, u.role, u.created_at, count(s.id)::int as scenario_count from users u left join scenarios s on s.user_id = u.id group by u.id order by u.created_at desc`
    return rows.map((row) => ({
      id: String(row.id),
      email: String(row.email),
      role: asRole(row.role),
      createdAt: new Date(String(row.created_at)).toISOString(),
      scenarioCount: Number(row.scenario_count ?? 0),
    }))
  }
  const data = await load()
  return data.users
    .map((user) => ({
      id: user.id,
      email: user.email,
      role: user.email === adminEmail() ? "admin" : user.role,
      createdAt: user.createdAt,
      scenarioCount: data.scenarios.filter((item) => item.userId === user.id).length,
    }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function setUserRole(id: string, role: UserRole) {
  if (hasDatabase()) {
    await ready()
    const rows = await sql()`update users set role = ${role} where id = ${id} returning id`
    return rows.length > 0
  }
  const data = await load()
  const user = data.users.find((item) => item.id === id)
  if (!user) return false
  user.role = role
  await save(data)
  return true
}

export async function deleteUser(id: string) {
  if (hasDatabase()) {
    await ready()
    const rows = await sql()`delete from users where id = ${id} returning id`
    return rows.length > 0
  }
  const data = await load()
  const nextUsers = data.users.filter((user) => user.id !== id)
  if (nextUsers.length === data.users.length) return false
  data.users = nextUsers
  data.scenarios = data.scenarios.filter((item) => item.userId !== id)
  await save(data)
  return true
}

export async function listAdminScenarios(): Promise<AdminScenarioRow[]> {
  if (hasDatabase()) {
    await ready()
    const rows = await sql()`select s.id, s.user_id, u.email, s.name, s.created_at from scenarios s join users u on u.id = s.user_id order by s.created_at desc`
    return rows.map((row) => ({
      id: String(row.id),
      userId: String(row.user_id),
      email: String(row.email),
      name: String(row.name),
      createdAt: new Date(String(row.created_at)).toISOString(),
    }))
  }
  const data = await load()
  return data.scenarios.map((item) => ({
    id: item.id,
    userId: item.userId,
    email: data.users.find((user) => user.id === item.userId)?.email ?? "",
    name: item.name,
    createdAt: item.createdAt,
  }))
}

export async function deleteAnyScenario(id: string) {
  if (hasDatabase()) {
    await ready()
    const rows = await sql()`delete from scenarios where id = ${id} returning id`
    return rows.length > 0
  }
  const data = await load()
  const next = data.scenarios.filter((item) => item.id !== id)
  if (next.length === data.scenarios.length) return false
  data.scenarios = next
  await save(data)
  return true
}

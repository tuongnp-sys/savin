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

export type LearnInviteStatus = "open" | "used" | "expired" | "revoked"

export type StoredLearnInvite = {
  id: string
  tokenHash: string
  label: string
  createdBy: string
  createdAt: string
  expiresAt: string
  revokedAt: string | null
  redeemedBy: string | null
  redeemedAt: string | null
}

export type StoredLearnAccess = {
  userId: string
  inviteId: string | null
  grantedAt: string
  revokedAt: string | null
}

export type AdminLearnInviteRow = {
  id: string
  label: string
  createdAt: string
  expiresAt: string
  status: LearnInviteStatus
  redeemedEmail: string | null
  redeemedAt: string | null
}

export type AdminLearnAccessRow = {
  userId: string
  email: string
  grantedAt: string
  inviteLabel: string | null
}

type StoreData = {
  users: StoredUser[]
  scenarios: StoredScenario[]
  learnInvites: StoredLearnInvite[]
  learnAccess: StoredLearnAccess[]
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
    const parsed = JSON.parse(raw) as Partial<StoreData>
    return {
      users: Array.isArray(parsed.users)
        ? parsed.users.map((user) => ({
            ...user,
            role: asRole(user.role),
            createdAt: user.createdAt || new Date().toISOString(),
          }))
        : [],
      scenarios: Array.isArray(parsed.scenarios) ? parsed.scenarios : [],
      learnInvites: Array.isArray(parsed.learnInvites) ? parsed.learnInvites : [],
      learnAccess: Array.isArray(parsed.learnAccess) ? parsed.learnAccess : [],
    }
  } catch {
    return { users: [], scenarios: [], learnInvites: [], learnAccess: [] }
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
  data.learnAccess = data.learnAccess.filter((item) => item.userId !== id)
  data.learnInvites = data.learnInvites.map((item) =>
    item.redeemedBy === id ? { ...item, redeemedBy: null } : item,
  )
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

function iso(value: unknown) {
  return value ? new Date(String(value)).toISOString() : new Date().toISOString()
}

function asInvite(row: Record<string, unknown>): StoredLearnInvite {
  return {
    id: String(row.id),
    tokenHash: String(row.token_hash),
    label: String(row.label),
    createdBy: String(row.created_by),
    createdAt: iso(row.created_at),
    expiresAt: iso(row.expires_at),
    revokedAt: row.revoked_at ? iso(row.revoked_at) : null,
    redeemedBy: row.redeemed_by ? String(row.redeemed_by) : null,
    redeemedAt: row.redeemed_at ? iso(row.redeemed_at) : null,
  }
}

export function learnInviteStatus(invite: StoredLearnInvite, now = Date.now()): LearnInviteStatus {
  if (invite.revokedAt) return "revoked"
  if (invite.redeemedBy || invite.redeemedAt) return "used"
  if (Date.parse(invite.expiresAt) <= now) return "expired"
  return "open"
}

export async function insertLearnInvite(invite: StoredLearnInvite) {
  if (hasDatabase()) {
    await ready()
    await sql()`insert into learn_invites (id, token_hash, label, created_by, created_at, expires_at)
      values (${invite.id}, ${invite.tokenHash}, ${invite.label}, ${invite.createdBy}, ${invite.createdAt}, ${invite.expiresAt})`
    return
  }
  const data = await load()
  data.learnInvites.unshift(invite)
  await save(data)
}

export async function findLearnInviteByHash(tokenHash: string) {
  if (hasDatabase()) {
    await ready()
    const rows = await sql()`select id, token_hash, label, created_by, created_at, expires_at, revoked_at, redeemed_by, redeemed_at
      from learn_invites where token_hash = ${tokenHash}`
    return rows[0] ? asInvite(rows[0]) : null
  }
  const data = await load()
  return data.learnInvites.find((item) => item.tokenHash === tokenHash) ?? null
}

export async function listLearnInvites(): Promise<AdminLearnInviteRow[]> {
  if (hasDatabase()) {
    await ready()
    const rows = await sql()`select i.id, i.label, i.created_at, i.expires_at, i.revoked_at, i.redeemed_by, i.redeemed_at, u.email
      from learn_invites i left join users u on u.id = i.redeemed_by order by i.created_at desc`
    return rows.map((row) => {
      const invite = asInvite({ ...row, token_hash: "", created_by: "" })
      return {
        id: invite.id,
        label: invite.label,
        createdAt: invite.createdAt,
        expiresAt: invite.expiresAt,
        status: learnInviteStatus(invite),
        redeemedEmail: row.email ? String(row.email) : null,
        redeemedAt: invite.redeemedAt,
      }
    })
  }
  const data = await load()
  return data.learnInvites.map((invite) => ({
    id: invite.id,
    label: invite.label,
    createdAt: invite.createdAt,
    expiresAt: invite.expiresAt,
    status: learnInviteStatus(invite),
    redeemedEmail: data.users.find((user) => user.id === invite.redeemedBy)?.email ?? null,
    redeemedAt: invite.redeemedAt,
  }))
}

export async function revokeLearnInvite(id: string) {
  const now = new Date().toISOString()
  if (hasDatabase()) {
    await ready()
    const rows = await sql()`update learn_invites set revoked_at = ${now} where id = ${id} and revoked_at is null returning id`
    return rows.length > 0
  }
  const data = await load()
  const invite = data.learnInvites.find((item) => item.id === id)
  if (!invite || invite.revokedAt) return false
  invite.revokedAt = now
  await save(data)
  return true
}

export async function hasLearnAccess(userId: string) {
  if (hasDatabase()) {
    await ready()
    const rows = await sql()`select user_id from learn_access where user_id = ${userId} and revoked_at is null`
    return rows.length > 0
  }
  const data = await load()
  return data.learnAccess.some((item) => item.userId === userId && !item.revokedAt)
}

export async function grantLearnAccess(userId: string, inviteId: string) {
  const now = new Date().toISOString()
  if (hasDatabase()) {
    await ready()
    await sql()`insert into learn_access (user_id, invite_id, granted_at, revoked_at)
      values (${userId}, ${inviteId}, ${now}, null)
      on conflict (user_id) do update set invite_id = ${inviteId}, granted_at = ${now}, revoked_at = null`
    return
  }
  const data = await load()
  const current = data.learnAccess.find((item) => item.userId === userId)
  if (current) {
    current.inviteId = inviteId
    current.grantedAt = now
    current.revokedAt = null
  } else {
    data.learnAccess.push({ userId, inviteId, grantedAt: now, revokedAt: null })
  }
  await save(data)
}

export async function redeemLearnInvite(userId: string, tokenHash: string) {
  const now = new Date().toISOString()
  if (hasDatabase()) {
    await ready()
    const claimed = await sql()`update learn_invites
      set redeemed_by = ${userId}, redeemed_at = ${now}
      where token_hash = ${tokenHash}
        and redeemed_by is null
        and revoked_at is null
        and expires_at > ${now}
      returning id`
    if (claimed[0]) {
      await grantLearnAccess(userId, String(claimed[0].id))
      return "ok" as const
    }
    const invite = await findLearnInviteByHash(tokenHash)
    if (!invite) return "invalid" as const
    if (invite.redeemedBy === userId) {
      await grantLearnAccess(userId, invite.id)
      return "ok" as const
    }
    const status = learnInviteStatus(invite)
    return status === "open" ? "used" : status
  }
  const data = await load()
  const invite = data.learnInvites.find((item) => item.tokenHash === tokenHash)
  if (!invite) return "invalid" as const
  if (invite.redeemedBy === userId) {
    const current = data.learnAccess.find((item) => item.userId === userId)
    if (current) {
      current.inviteId = invite.id
      current.grantedAt = now
      current.revokedAt = null
    } else {
      data.learnAccess.push({ userId, inviteId: invite.id, grantedAt: now, revokedAt: null })
    }
    await save(data)
    return "ok" as const
  }
  const status = learnInviteStatus(invite)
  if (status !== "open") return status
  invite.redeemedBy = userId
  invite.redeemedAt = now
  const current = data.learnAccess.find((item) => item.userId === userId)
  if (current) {
    current.inviteId = invite.id
    current.grantedAt = now
    current.revokedAt = null
  } else {
    data.learnAccess.push({ userId, inviteId: invite.id, grantedAt: now, revokedAt: null })
  }
  await save(data)
  return "ok" as const
}

export async function listLearnAccess(): Promise<AdminLearnAccessRow[]> {
  if (hasDatabase()) {
    await ready()
    const rows = await sql()`select a.user_id, u.email, a.granted_at, i.label
      from learn_access a join users u on u.id = a.user_id
      left join learn_invites i on i.id = a.invite_id
      where a.revoked_at is null order by a.granted_at desc`
    return rows.map((row) => ({
      userId: String(row.user_id),
      email: String(row.email),
      grantedAt: iso(row.granted_at),
      inviteLabel: row.label ? String(row.label) : null,
    }))
  }
  const data = await load()
  return data.learnAccess
    .filter((item) => !item.revokedAt)
    .map((item) => ({
      userId: item.userId,
      email: data.users.find((user) => user.id === item.userId)?.email ?? "",
      grantedAt: item.grantedAt,
      inviteLabel: data.learnInvites.find((invite) => invite.id === item.inviteId)?.label ?? null,
    }))
    .sort((a, b) => b.grantedAt.localeCompare(a.grantedAt))
}

export async function revokeLearnAccess(userId: string) {
  const now = new Date().toISOString()
  if (hasDatabase()) {
    await ready()
    const rows = await sql()`update learn_access set revoked_at = ${now} where user_id = ${userId} and revoked_at is null returning user_id`
    return rows.length > 0
  }
  const data = await load()
  const row = data.learnAccess.find((item) => item.userId === userId && !item.revokedAt)
  if (!row) return false
  row.revokedAt = now
  await save(data)
  return true
}

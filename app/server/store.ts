import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"

export type StoredUser = {
  id: string
  email: string
  passwordHash: string
}

export type StoredScenario = {
  id: string
  userId: string
  name: string
  createdAt: string
  payload: unknown
}

type StoreData = {
  users: StoredUser[]
  scenarios: StoredScenario[]
}

const file = path.join(process.cwd(), "data", "store.json")

async function load(): Promise<StoreData> {
  try {
    const raw = await readFile(file, "utf8")
    const parsed = JSON.parse(raw) as StoreData
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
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

export async function findUserByEmail(email: string) {
  const data = await load()
  return data.users.find((user) => user.email === email) ?? null
}

export async function findUserById(id: string) {
  const data = await load()
  return data.users.find((user) => user.id === id) ?? null
}

export async function insertUser(user: StoredUser) {
  const data = await load()
  if (data.users.some((item) => item.email === user.email)) return false
  data.users.push(user)
  await save(data)
  return true
}

export async function listScenarios(userId: string) {
  const data = await load()
  return data.scenarios.filter((item) => item.userId === userId)
}

export async function insertScenario(scenario: StoredScenario) {
  const data = await load()
  data.scenarios.unshift(scenario)
  await save(data)
}

export async function deleteScenario(userId: string, id: string) {
  const data = await load()
  const next = data.scenarios.filter((item) => !(item.userId === userId && item.id === id))
  if (next.length === data.scenarios.length) return false
  data.scenarios = next
  await save(data)
  return true
}

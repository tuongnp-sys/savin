import { neon } from "@neondatabase/serverless"

type Row = Record<string, unknown>
type Query = (strings: TemplateStringsArray, ...values: unknown[]) => Promise<Row[]>

let schema: Promise<void> | undefined

export function hasDatabase() {
  return Boolean(databaseUrl(false))
}

function databaseUrl(required = true) {
  let url = process.env.DATABASE_URL?.trim() ?? ""
  if ((url.startsWith('"') && url.endsWith('"')) || (url.startsWith("'") && url.endsWith("'"))) {
    url = url.slice(1, -1)
  }
  if (!url && required) throw new Error("config")
  return url
}

export function sql(): Query {
  const run = neon(databaseUrl()) as (strings: TemplateStringsArray, ...values: unknown[]) => Promise<unknown>
  return async (strings, ...values) => {
    const result = await run(strings, ...values)
    return Array.isArray(result) ? (result as Row[]) : []
  }
}

export function ready() {
  if (!hasDatabase()) return Promise.resolve()
  schema ??= migrate().catch((error: unknown) => {
    schema = undefined
    throw error
  })
  return schema
}

async function migrate() {
  const db = sql()
  await db`create table if not exists users (
    id uuid primary key,
    email text not null unique,
    password_hash text not null,
    role text not null default 'user',
    created_at timestamptz not null default now()
  )`
  await db`alter table users add column if not exists role text not null default 'user'`
  await db`create table if not exists scenarios (
    id uuid primary key,
    user_id uuid not null references users(id) on delete cascade,
    name text not null,
    payload jsonb not null,
    created_at timestamptz not null default now()
  )`
  await db`create index if not exists scenarios_by_user on scenarios (user_id, created_at desc)`
  await db`create table if not exists learn_invites (
    id uuid primary key,
    token_hash text not null unique,
    label text not null,
    created_by uuid not null references users(id) on delete cascade,
    created_at timestamptz not null default now(),
    expires_at timestamptz not null,
    revoked_at timestamptz,
    redeemed_by uuid references users(id) on delete set null,
    redeemed_at timestamptz
  )`
  await db`create table if not exists learn_access (
    user_id uuid primary key references users(id) on delete cascade,
    invite_id uuid references learn_invites(id) on delete set null,
    granted_at timestamptz not null default now(),
    revoked_at timestamptz
  )`
}

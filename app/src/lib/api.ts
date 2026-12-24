export async function api(path: string, init?: RequestInit) {
  const response = await fetch(path, {
    ...init,
    credentials: "include",
    cache: "no-store",
    headers: {
      "content-type": "application/json",
      ...(init?.headers ?? {}),
    },
  })
  const data = (await response.json().catch(() => ({}))) as { error?: string; [key: string]: unknown }
  return { ok: response.ok, status: response.status, data }
}

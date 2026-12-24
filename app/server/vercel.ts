import type { IncomingMessage, ServerResponse } from "node:http"
import { dispatch } from "./dispatch.ts"

function cookieHeader(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value.join("; ")
  return value
}

function write(res: ServerResponse, result: { status: number; body: unknown; cookies?: string[] }) {
  if (result.cookies?.length) res.setHeader("Set-Cookie", result.cookies)
  res.statusCode = result.status
  res.setHeader("Content-Type", "application/json; charset=utf-8")
  res.setHeader("Cache-Control", "no-store")
  res.end(JSON.stringify(result.body))
}

export function vercel(route: string) {
  return async function handler(req: IncomingMessage & { body?: unknown }, res: ServerResponse) {
    try {
      const result = await dispatch(route, {
        url: req.url ?? "/",
        cookie: cookieHeader(req.headers.cookie),
        body: req.body,
      })
      write(res, result)
    } catch (error) {
      console.error(error)
      write(res, { status: 500, body: { error: "server" } })
    }
  }
}

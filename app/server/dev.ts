import type { IncomingMessage, ServerResponse } from "node:http"
import { dispatch } from "./dispatch.js"

const routes: Record<string, string> = {
  "GET /api/auth/me": "me",
  "POST /api/auth/register": "register",
  "POST /api/auth/login": "login",
  "POST /api/auth/logout": "logout",
  "GET /api/scenarios": "scenarios.get",
  "POST /api/scenarios": "scenarios.post",
  "DELETE /api/scenarios": "scenarios.delete",
  "GET /api/admin/overview": "admin.overview",
  "GET /api/admin/users": "admin.users.get",
  "PATCH /api/admin/users": "admin.users.patch",
  "DELETE /api/admin/users": "admin.users.delete",
  "GET /api/admin/scenarios": "admin.scenarios.get",
  "DELETE /api/admin/scenarios": "admin.scenarios.delete",
  "GET /api/admin/learn": "admin.learn.get",
  "POST /api/admin/learn": "admin.learn.post",
  "DELETE /api/admin/learn": "admin.learn.delete",
  "GET /api/learn/invite": "learn.invite",
  "POST /api/learn/redeem": "learn.redeem",
  "GET /api/learn/lessons": "learn.lessons",
  "GET /api/learn/lesson": "learn.lesson",
}

export function apiMiddleware(req: IncomingMessage, res: ServerResponse, next: (error?: unknown) => void) {
  const url = req.url ?? ""
  if (!url.startsWith("/api/")) {
    next()
    return
  }
  const chunks: Buffer[] = []
  req.on("data", (chunk: Buffer) => {
    chunks.push(Buffer.from(chunk))
  })
  req.on("end", () => {
    void answer(req, res, url, Buffer.concat(chunks).toString("utf8"))
  })
}

async function answer(req: IncomingMessage, res: ServerResponse, url: string, raw: string) {
  const path = new URL(url, "http://local").pathname.replace(/\/$/, "") || "/"
  const route = routes[`${req.method ?? "GET"} ${path}`]
  if (!route) {
    res.statusCode = 404
    res.setHeader("Content-Type", "application/json; charset=utf-8")
    res.end(JSON.stringify({ error: "missing" }))
    return
  }
  let body: unknown
  if (raw) {
    try {
      body = JSON.parse(raw) as unknown
    } catch {
      res.statusCode = 400
      res.end(JSON.stringify({ error: "invalid" }))
      return
    }
  }
  try {
    const result = await dispatch(route, { url, cookie: req.headers.cookie, body })
    if (result.cookies?.length) res.setHeader("Set-Cookie", result.cookies)
    res.statusCode = result.status
    res.setHeader("Content-Type", "application/json; charset=utf-8")
    res.setHeader("Cache-Control", "no-store")
    res.end(JSON.stringify(result.body))
  } catch (error) {
    console.error(error)
    res.statusCode = 500
    res.end(JSON.stringify({ error: "server" }))
  }
}

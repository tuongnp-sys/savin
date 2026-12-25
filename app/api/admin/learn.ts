import type { IncomingMessage, ServerResponse } from "node:http"
import { vercel } from "../../server/vercel.js"

export default async function handler(req: IncomingMessage & { body?: unknown }, res: ServerResponse) {
  const method = req.method ?? "GET"
  const route = method === "POST" ? "admin.learn.post" : method === "DELETE" ? "admin.learn.delete" : "admin.learn.get"
  return vercel(route)(req, res)
}

import type { IncomingMessage, ServerResponse } from "node:http"
import { vercel } from "../../server/vercel.js"

export default async function handler(req: IncomingMessage & { body?: unknown }, res: ServerResponse) {
  const method = req.method ?? "GET"
  const route = method === "PATCH" ? "admin.users.patch" : method === "DELETE" ? "admin.users.delete" : "admin.users.get"
  return vercel(route)(req, res)
}

import type { IncomingMessage, ServerResponse } from "node:http"
import { vercel } from "../../server/vercel.ts"

export default async function handler(req: IncomingMessage & { body?: unknown }, res: ServerResponse) {
  const method = req.method ?? "GET"
  const route = method === "DELETE" ? "admin.scenarios.delete" : "admin.scenarios.get"
  return vercel(route)(req, res)
}

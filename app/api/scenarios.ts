import type { IncomingMessage, ServerResponse } from "node:http"
import { vercel } from "../server/vercel.js"

export default async function handler(req: IncomingMessage & { body?: unknown }, res: ServerResponse) {
  const method = req.method ?? "GET"
  const route = method === "POST" ? "scenarios.post" : method === "DELETE" ? "scenarios.delete" : "scenarios.get"
  return vercel(route)(req, res)
}

import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv } from "vite"
import { apiMiddleware } from "./server/dev.ts"

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "")
  for (const [key, value] of Object.entries(env)) {
    if (process.env[key] === undefined) process.env[key] = value
  }
  return {
    plugins: [
      react(),
      {
        name: "savin-api",
        configureServer(server) {
          server.middlewares.use(apiMiddleware)
        },
      },
    ],
  }
})

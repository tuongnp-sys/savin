import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "./App.tsx"
import { AccountProvider } from "./lib/account.tsx"
import { LocaleProvider } from "./lib/locale.tsx"
import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <LocaleProvider>
        <AccountProvider>
          <App />
        </AccountProvider>
      </LocaleProvider>
    </BrowserRouter>
  </StrictMode>,
)

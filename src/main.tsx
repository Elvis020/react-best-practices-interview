import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App"
import { ensureSeedData } from "./storage"
import { seedTodos } from "./seedData"

ensureSeedData(seedTodos)

const rootElement = document.getElementById("root")

if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
} else {
  console.error("Unable to start app: missing #root element")
}

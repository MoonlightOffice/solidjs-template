import { describe, expect, it } from "vitest"
import { render } from "@solidjs/web"
import App from "./App.tsx"

describe("App", () => {
  it("renders without crashing", () => {
    const root = document.createElement("div")
    document.body.append(root)

    const dispose = render(() => <App />, root)

    expect(root.textContent).toContain("Hello world")

    dispose()
    root.remove()
  })
})

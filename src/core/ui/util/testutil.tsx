import { render } from "@solidjs/web"
import { JSX } from "solid-js"

export function renderTest(Component: JSX.Element): () => void {
  const root = document.createElement("div")
  document.body.append(root)

  const dispose = render(() => Component, root)

  return () => {
    dispose()
    root.remove()
  }
}

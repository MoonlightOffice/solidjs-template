/// <reference types="vitest/config" />
import { defineConfig } from "vite"
import { playwright } from "@vitest/browser-playwright"
import solidPlugin from "vite-plugin-solid"
import devtools from "solid-devtools/vite"
import deno from "@deno/vite-plugin"

export default defineConfig({
  plugins: [deno(), devtools(), solidPlugin()],
  server: {
    port: 3000,
  },
  build: {
    target: "esnext",
  },
  test: {
    browser: {
      provider: playwright(),
      enabled: true,
      headless: true,
      fileParallelism: true,
      // at least one instance is required
      instances: [
        { browser: "chromium" },
      ],
    },
    environment: "node"
  },
})

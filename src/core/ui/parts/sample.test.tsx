import { describe, expect, test } from "vitest"
import { renderTest } from "~/core/ui/util/testutil.tsx"
import { Sample } from "./sample.tsx"

describe("ui.Sample", () => {
  interface In {
    name?: string
  }

  interface Want {
    derivedMessage: string
  }

  function message(name: string): string {
    return `Hello world, ${name}!`
  }

  const tests: {
    name: string
    in: In
    want: Want
  }[] = [
    {
      name: "give name 'Mizuki'; got greetings with 'Mizuki'",
      in: { name: "Mizuki" },
      want: { derivedMessage: message("Mizuki") },
    },
    {
      name: "give nothing; got greetings with 'John'",
      in: {},
      want: { derivedMessage: message("John") },
    },
  ]

  for (const tt of tests) {
    test(tt.name, () => {
      using cleanup = new DisposableStack()

      const dispose = renderTest(<Sample name={tt.in.name} />)
      cleanup.defer(dispose)

      const greetingsElement = document.querySelector('[data-testid="greetings"]')
      expect(greetingsElement?.textContent).toBe(tt.want.derivedMessage)
    })
  }
})

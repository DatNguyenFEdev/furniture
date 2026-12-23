import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "var(--ivory)",
        charcoal: "var(--charcoal)",
        walnut: "var(--walnut)",
        sand: "var(--sand)",
        gold: "var(--gold)"
      }
    }
  }
} satisfies Config;

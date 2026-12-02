import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        body: ['"Work Sans"', "system-ui", "sans-serif"],
        jp: ['"Noto Serif JP"', '"Hiragino Mincho ProN"', '"Yu Mincho"', "serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        card: "hsl(var(--card))",
        cream: "hsl(var(--cream) / <alpha-value>)",
        charcoal: "hsl(var(--charcoal) / <alpha-value>)",
        "rose-ink": "hsl(var(--rose-ink) / <alpha-value>)",
        crimson: "hsl(var(--crimson) / <alpha-value>)",
        wine: "hsl(var(--wine) / <alpha-value>)",
        pink: {
          DEFAULT: "hsl(var(--pink) / <alpha-value>)",
          light: "hsl(var(--pink-light) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted) / <alpha-value>)",
          foreground: "hsl(var(--muted-foreground))",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;

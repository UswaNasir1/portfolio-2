import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ground: "var(--color-ground)",
        surface: "var(--color-surface)",
        ink: "var(--color-ink)",
        muted: "var(--color-muted)",
        border: "var(--color-border)",
        "border-strong": "var(--color-border-strong)",
        soft: "var(--color-soft)",
        accent: "var(--color-accent)",
        yellow: "var(--color-yellow)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1200px",
      },
      borderRadius: {
        card: "24px",
        "card-lg": "28px",
      },
      letterSpacing: {
        tightest: "-0.05em",
        display: "-0.03em",
        label: "0.08em",
      },
      boxShadow: {
        lift: "0 12px 32px -16px rgba(28, 27, 26, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        accent: {
          300: "#fca5a5",
          400: "#f87171",
          500: "#ef4444",
          600: "#dc2626",
          700: "#b91c1c",
        },
        dark: "#0a0a0a",
        charcoal: "#141414",
        smoke: "#1e1e1e",
        chalk: "#f5f5f5",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      animation: {
        "fire-glow": "fireGlow 3s ease-in-out infinite",
      },
      keyframes: {
        fireGlow: {
          "0%, 100%": { boxShadow: "0 0 40px #ef44444d" },
          "50%": { boxShadow: "0 0 80px #ef444499" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

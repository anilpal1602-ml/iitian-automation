import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./styles/**/*.{css}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#F7F7F6",
        surface: "#FFFFFF",
        text: "#111111",
        muted: "#5B616A",
        border: "rgba(17,17,17,0.10)",
        accent: "#2563EB",
        accentOrange: "#FF7A1A",
        darkBand: "#2B1F2A",
        deepBlue: "#0B1F3B"
      },
      boxShadow: {
        soft: "0 30px 80px -60px rgba(17,17,17,0.55), 0 15px 30px -25px rgba(17,17,17,0.2)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;

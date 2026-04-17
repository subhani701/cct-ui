import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",
        canvas: "#FFFFFF",
        "canvas-warm": "#FAFAF7",
        gold: "#C9A961",
        "gold-soft": "rgba(201, 169, 97, 0.12)",
        "gold-line": "rgba(201, 169, 97, 0.28)",
        red: "#B8001F",
        muted: "#6B6B6B",
        "muted-2": "#8a8a8a",
        border: "#E8E8E8",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.18em",
        brand: "0.15em",
      },
      maxWidth: {
        content: "1100px",
        wide: "1240px",
      },
      transitionTimingFunction: {
        gallery: "cubic-bezier(.16, 1, .3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;

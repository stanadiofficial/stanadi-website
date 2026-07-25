import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        stanadi: {
          black: "#0a0a0a",
          charcoal: "#141414",
          silver: "#a3a3a3",
          mist: "#e5e5e5",
          white: "#fafafa",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        cinematic: "0.2em",
        wide: "0.35em",
      },
      animation: {
        "fade-slow": "fade 8s ease-in-out infinite alternate",
      },
      keyframes: {
        fade: {
          "0%": { opacity: "0.85" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

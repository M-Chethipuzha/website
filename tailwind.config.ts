import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.mdx",
    "./lib/**/*.ts",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        // Monochrome editorial accent — warm ink (600 is the primary near-black).
        accent: {
          50: "#f6f5f1",
          100: "#ebe9e3",
          200: "#dbd8cf",
          300: "#c2beb2",
          400: "#a5a196",
          500: "#57544b",
          600: "#1c1b17",
          700: "#151411",
          800: "#100f0d",
          900: "#0b0a09",
        },
        surface: {
          light: "#eceae5", // warm editorial paper
          dark: "#0d0c0a", // warm near-black
          "card-light": "#f7f6f3",
          "card-dark": "#161512",
        },
      },
      maxWidth: {
        content: "120rem",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
      typography: {},
    },
  },
  plugins: [],
};

export default config;

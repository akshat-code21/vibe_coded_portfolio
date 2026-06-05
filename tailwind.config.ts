import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        futura: [
          "Futura",
          "Futura PT",
          "Avenir Next",
          "Avenir",
          "Century Gothic",
          "Inter",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        paper: "#fbfaf6",
        ink: "#1c221f",
        sage: "#697d67",
        clay: "#c56f4f",
        lake: "#2f6f88",
        wheat: "#f1d9a7",
      },
      boxShadow: {
        soft: "0 18px 55px rgba(31, 41, 55, 0.09)",
      },
    },
  },
  plugins: [],
} satisfies Config;

import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mist: {
          50: "#F4F6F8",
          100: "#EAEFF3",
          200: "#DDE3E8",
          300: "#C5D0DA",
          400: "#9AAAB8",
          500: "#6B7D8F",
        },
        plum: {
          50: "#FAF5F9",
          100: "#F3E8F1",
          200: "#E3C7DF",
          300: "#C895C0",
          400: "#A5599A",
          500: "#7E2E72",
          600: "#5C1B52",
          700: "#4A1442",
          800: "#3A0F34",
          900: "#260922",
          950: "#140412",
        },
        gold: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#F7BA24",
          500: "#EAA000",
          600: "#C78300",
          700: "#9A6100",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px -4px rgba(58, 15, 52, 0.08), 0 1px 3px rgba(15, 23, 42, 0.05)",
        "card-hover":
          "0 14px 30px -8px rgba(58, 15, 52, 0.16), 0 4px 10px rgba(15, 23, 42, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;

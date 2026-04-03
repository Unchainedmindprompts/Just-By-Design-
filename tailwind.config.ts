import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          teal: "#2d4e4e",
          coral: "#e8563a",
          "coral-dark": "#c94428",
          offwhite: "#f5f5f0",
          dark: "#1a1a1a",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
        script: ["Dancing Script", "cursive"],
      },
    },
  },
  plugins: [],
};
export default config;

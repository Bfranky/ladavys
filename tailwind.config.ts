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
        forest: { DEFAULT: "#0B3B2E", tint: "#E6EFEC" },
        yolk: { DEFAULT: "#F5B83D", tint: "#FDF1D6" },
        cream: "#FFFAF0",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-dmsans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "32px",
        img: "40px",
      },
      boxShadow: {
        float: "0 20px 50px -20px rgba(11, 59, 46, 0.35)",
        floatHover: "0 30px 70px -20px rgba(11, 59, 46, 0.5)",
      },
    },
  },
  plugins: [],
};

export default config;

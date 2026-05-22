import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#faf6f1",
        linen: "#e9dcc6",
        clay: "#c86f4a",
        tomato: "#c86f4a",
        sage: "#7a8462",
        ink: "#4e5a3f",
        gold: "#c86f4a",
      },
      boxShadow: {
        glow: "0 24px 70px rgba(200, 111, 74, 0.22)",
        soft: "0 18px 55px rgba(78, 90, 63, 0.14)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Montserrat", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        reveal: {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        reveal: "reveal 0.8s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;

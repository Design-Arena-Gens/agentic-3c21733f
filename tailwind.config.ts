import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#f50057",
        accent: "#ffb400",
        dark: "#1a1a1a",
        light: "#fff8f2"
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'Poppins'", "sans-serif"]
      },
      boxShadow: {
        glow: "0 20px 45px rgba(245, 0, 87, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;

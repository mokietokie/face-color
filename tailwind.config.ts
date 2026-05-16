import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#201b20",
        muted: "#746a70",
        line: "#e9e1df",
        paper: "#fffaf7",
        rose: "#c95f7d",
        plum: "#7c4a63",
        blue: "#6a8fbd",
        mint: "#8fb9a8",
        lemon: "#f2d56b"
      },
      boxShadow: {
        soft: "0 18px 48px rgba(51, 38, 48, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;

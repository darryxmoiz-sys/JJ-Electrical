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
        ink: {
          DEFAULT: "#0A0A0A",
          soft: "#1A1A18",
        },
        bone: {
          DEFAULT: "#F5F3EF",
          dim: "#EAE7DF",
        },
        ochre: {
          DEFAULT: "#B68A35",
          light: "#D4AC5C",
          dark: "#8C6A28",
        },
        line: "rgba(10,10,10,0.12)",
        "line-on-dark": "rgba(245,243,239,0.14)",
      },
      fontFamily: {
        display: ["var(--font-instrument)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
      keyframes: {
        "rule-draw": {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
        "tick": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
      },
      animation: {
        "rule-draw": "rule-draw 0.9s cubic-bezier(0.65,0,0.35,1) forwards",
        tick: "tick 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

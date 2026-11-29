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
        "sky-primary": "#0ea5e9",
        "sky-dark": "#0369a1",
        "sky-light": "#38bdf8",
        "sky-glow": "#7dd3fc",
        "surface": "#1a1a2e",
        "surface-light": "#252545",
        "surface-dark": "#0f0f1e",
      },
      fontFamily: {
        heading: ['"Space Grotesk"', "sans-serif"],
        body: ['"Inter"', "sans-serif"],
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "water-drop": "water-drop 1.2s ease-in forwards",
        bubble: "bubble 2s ease-in-out infinite",
        sparkle: "sparkle 1.5s ease-in-out infinite",
        "slide-up": "slide-up 0.8s ease-out forwards",
        "fade-in": "fade-in 0.6s ease-out forwards",
        "spin-slow": "spin 3s linear infinite",
        "wash-wipe": "wash-wipe 1.5s ease-in-out forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "glow-pulse": {
          "0%, 100%": {
            filter: "drop-shadow(0 0 10px rgba(14,165,233,0.3))",
          },
          "50%": {
            filter: "drop-shadow(0 0 30px rgba(14,165,233,0.7))",
          },
        },
        "water-drop": {
          "0%": { transform: "translateY(-120vh)", opacity: "0" },
          "10%": { opacity: "1" },
          "100%": { transform: "translateY(120vh)", opacity: "0.3" },
        },
        bubble: {
          "0%, 100%": {
            transform: "scale(1) translateY(0)",
            opacity: "0.6",
          },
          "50%": {
            transform: "scale(1.3) translateY(-15px)",
            opacity: "1",
          },
        },
        sparkle: {
          "0%, 100%": { opacity: "0", transform: "scale(0) rotate(0deg)" },
          "50%": { opacity: "1", transform: "scale(1) rotate(180deg)" },
        },
        "slide-up": {
          "0%": { transform: "translateY(60px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "wash-wipe": {
          "0%": { clipPath: "inset(0 100% 0 0)" },
          "100%": { clipPath: "inset(0 0 0 0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

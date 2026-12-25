import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary: Dark Forest Green #14532D, Secondary: Fresh Green #22C55E
        forest: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
          950: "#0a2e18",
        },
        // Accent: Golden Yellow #FACC15
        gold: {
          50: "#fefce8",
          100: "#fef9c3",
          200: "#fef08a",
          300: "#fde047",
          400: "#facc15",
          500: "#eab308",
          600: "#ca8a04",
          700: "#a16207",
        },
        cream: "#FFFEF5",
        ink: "#0F2417",
      },
      fontFamily: {
        sans: [
          "var(--font-jakarta)",
          "var(--font-hind)",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "var(--font-jakarta)",
          "var(--font-hind)",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 12px 32px -14px rgba(20, 83, 45, 0.22)",
        soft: "0 6px 20px -10px rgba(20, 83, 45, 0.18)",
        glow: "0 18px 45px -18px rgba(20, 83, 45, 0.45)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "slide-down": {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "fade-in": "fade-in 0.5s ease-out both",
        float: "float 5s ease-in-out infinite",
        "slide-down": "slide-down 0.22s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;

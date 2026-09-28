/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#182420",
        teal: {
          50: "#eef4f2",
          100: "#d3e5e0",
          200: "#a7cbc1",
          300: "#79b0a1",
          400: "#4c9483",
          500: "#2c7a6b",
          600: "#1f5f53",
          700: "#194b42",
          800: "#12463f",
          900: "#0b2b26",
          950: "#061a16",
        },
        sand: {
          50: "#faf8f4",
          100: "#f6f5f0",
          200: "#eadfd0",
          300: "#ddc9a8",
          400: "#cbb187",
        },
        gold: {
          300: "#e8cf9c",
          400: "#d7b06b",
          500: "#c89b4a",
          600: "#a67e37",
          700: "#7d5c26",
        },
        mint: "#cfe9e2",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["'Plus Jakarta Sans'", "sans-serif"],
      },
      boxShadow: {
        soft: "0 14px 34px -22px rgba(11,43,38,0.45)",
        card: "0 28px 60px -34px rgba(11,43,38,0.5)",
        lift: "0 38px 80px -38px rgba(11,43,38,0.55)",
        inset: "inset 0 1px 0 0 rgba(255,255,255,0.55)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 1px 1px, rgba(18,36,32,0.06) 1px, transparent 0)",
        "gold-sheen": "linear-gradient(100deg, transparent 15%, rgba(232,207,156,0.7) 50%, transparent 85%)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "floaty-slow": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-16px) rotate(1.5deg)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(1.7)" },
        },
        "draw-line": {
          "0%": { strokeDashoffset: "1" },
          "100%": { strokeDashoffset: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        "floaty-slow": "floaty-slow 9s ease-in-out infinite",
        "pulse-soft": "pulse-soft 2.8s ease-in-out infinite",
        "draw-line": "draw-line 2.6s ease-out forwards",
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};

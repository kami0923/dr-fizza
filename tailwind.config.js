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
        },
        sand: {
          50: "#faf8f4",
          100: "#f6f5f0",
          200: "#eadfd0",
          300: "#ddc9a8",
        },
        gold: {
          400: "#d7b06b",
          500: "#c89b4a",
          600: "#a67e37",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["'Plus Jakarta Sans'", "sans-serif"],
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 1px 1px, rgba(18,36,32,0.06) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};

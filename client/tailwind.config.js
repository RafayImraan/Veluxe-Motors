/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gold: "#e6c47a",
        goldDark: "#bfa14f",
        night: "#08090b",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 1s ease forwards",
        shimmer: "shimmer 2.8s ease infinite",
        float: "float 2.4s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        sand: {
          50: "#fdf8f0",
          100: "#f5ead6",
          200: "#e8d5b0",
          900: "#2d1f0a",
        },
        teal: {
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
        },
        coral: {
          400: "#fb7185",
          500: "#f43f5e",
        },
        ink: "#1a1209",
      },
      fontFamily: {
        arabic: ["Tajawal", "sans-serif"],
        display: ["Playfair Display", "serif"],
      },
    },
  },
  plugins: [],
};
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hero: "#ebdc0b",
      },
      fontFamily: {
        timmons: ['"Timmons NY"', "sans-serif"],
        ppNeue: ['"PP Neue World"', "serif"],
      },
    },
  },
  plugins: [],
}

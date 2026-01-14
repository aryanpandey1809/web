/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        woodbloomDark: "#1B2421",
        woodbloomAccent: "#E9984E"
      },
      fontFamily: {
        serifDisplay: ["'Playfair Display'", "serif"],
        uiSans: ["Inter", "ui-sans-serif", "system-ui"]
      }
    }
  },
  plugins: [],
}

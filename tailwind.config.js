/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        header: "#2F4F4F",   // your header color
        gold: "#D4AF37",     // your button/cart color
      },
    },
  },
  plugins: [],
}

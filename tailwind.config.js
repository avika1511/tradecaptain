/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0d2040',
          mid: '#1a3a6b',
          light: '#1e4fa3',
        },
        gold: {
          DEFAULT: '#d4860a',
          light: '#f0a832',
          btn: '#c8830f',
        },
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

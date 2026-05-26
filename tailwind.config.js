/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cream': '#FDF9F1',
        'primary-green': '#0A422B',
        'accent-yellow': '#FFC222',
        'accent-red': '#C92F27',
      },
      fontFamily: {
        // Thiết lập Poppins làm font mặc định
        sans: ['Poppins', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
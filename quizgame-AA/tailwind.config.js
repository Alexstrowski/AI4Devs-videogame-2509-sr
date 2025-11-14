/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        correct: '#22c55e',    // green-500
        incorrect: '#ef4444',  // red-500
      },
    },
  },
  plugins: [],
}

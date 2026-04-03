/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          primary: '#E8531F',
          soft: '#FFEFEA',
        },
        dark: {
          teal: '#1B3535',
          brown: '#3E2723',
          text: '#1C1D20',
        },
        gray: {
          text: '#6B7280',
        },
        cream: '#FFFDD0',
        border: {
          soft: '#F3F4F6',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}


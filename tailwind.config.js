/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        indigo: {
          950: '#0b0f2e'
        },
        accent: {
          DEFAULT: '#7c3aed'
        }
      },
      boxShadow: {
        soft: '0 10px 25px rgba(0,0,0,0.15)'
      }
    }
  },
  plugins: [],
}
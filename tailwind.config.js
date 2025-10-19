/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily:{
        'Gantari': ['Gantari', 'sans-serif'],
        'Iceland': ['Iceland', 'sans-serif']
      },
      colors: {
        'primary': "rgba(var(--color-bg-1) / <alpha-value>)",
        'secondary': "rgba(var(--color-bg-2) / <alpha-value>)",
        'primary_text': "rgba(var(--color-primary-1) / <alpha-value>)",
        'secondary_text': "rgba(var(--color-primary-2) / <alpha-value>)",
      }
    },
    
  },
  plugins: [],
}
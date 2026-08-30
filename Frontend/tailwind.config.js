/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        char: { DEFAULT: '#201A16', 800: '#2B241F', 700: '#3A322B' },
        cream: '#FFF9F2',
        chili: { DEFAULT: '#E14434', 600: '#C7361F', 50: '#FDEAE7' },
        mango: { DEFAULT: '#F2A93B', 50: '#FEF3E2' },
        basil: { DEFAULT: '#3E7A4C', 50: '#E8F3EA' },
      },
      fontFamily: {
        display: ['"Outfit"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      borderRadius: { blob: '2rem 2rem 2rem 0.5rem' },
      boxShadow: {
        card: '0 8px 24px -12px rgba(32, 26, 22, 0.18)',
        pop: '0 12px 32px -8px rgba(225, 68, 52, 0.35)',
      },
    },
  },
  plugins: [],
};

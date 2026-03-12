/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: '#F0EBE1', 2: '#EDE7DC' },
        orange: '#E8431A',
        purple: { DEFAULT: '#7B2FE0', 2: '#9B4DFF' },
        pink: '#E040A0',
        'brand-gray': '#6B6560',
        'brand-border': '#DDD8CF',
        'brand-black': '#0D0D0D',
      },
      fontFamily: { sans: ['"Helvetica Neue"', '"Arial Black"', 'Arial', 'sans-serif'] },
    },
  },
  plugins: [],
}

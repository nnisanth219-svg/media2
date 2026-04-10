/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{ts,tsx,js,jsx}',
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'void':    '#0B0B0F',
        'arcade':  '#1A0A2E',
        'phosphor':'#39FF14',
        'magenta': '#FF2D95',
        'warm':    '#E8E6E1',
      },
      fontFamily: {
        sans:    ['DM Sans', 'ui-sans-serif', 'system-ui'],
        display: ['Manrope', 'ui-sans-serif', 'system-ui'],
      },
      borderRadius: {
        'phone': '2.5rem',
        'arch':  '12rem',
      },
    },
  },
  plugins: [],
};
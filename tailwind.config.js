/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./**/*.{html,js}', '!./node_modules/**', '!./backup/**'],
  theme: {
    extend: {
      colors: {
        navy: '#0B0F1A',
        surface: '#111827',
        violet: '#8B5CF6',
        cyan: '#22D3EE'
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Poppins', 'sans-serif']
      }
    }
  },
  plugins: []
};

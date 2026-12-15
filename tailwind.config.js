/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { chinh: { DEFAULT: '#059669', dam: '#047857', nhat: '#ecfdf5' } },
      fontFamily: { tieude: ['"Playfair Display"', 'Georgia', 'serif'], thuong: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};

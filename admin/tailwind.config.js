/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        noir: {
          DEFAULT: '#0a0a0a',
          light: '#151515',
          muted: '#2a2a2a',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdf9f0',
          200: '#faf3e3',
          300: '#f5e9d0',
          400: '#eed9b0',
          500: '#e4c78a',
          600: '#d4ad5e',
          700: '#b8923d',
          800: '#947433',
          900: '#795f2d',
          950: '#403318',
        },
        warm: {
          sand: '#e8dcc8',
          gold: '#c9a227',
          amber: '#d4a84b',
          brown: '#6b5344',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

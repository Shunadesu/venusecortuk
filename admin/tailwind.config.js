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
        ink: {
          DEFAULT: '#1c1a17',
          soft: '#4a463f',
          muted: '#8a8479',
          line: '#e6e1d7',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(28, 26, 23, 0.04), 0 4px 16px rgba(28, 26, 23, 0.04)',
        float: '0 12px 40px rgba(28, 26, 23, 0.12)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-left': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out',
        'slide-up': 'slide-up 0.25s ease-out',
        'slide-in-left': 'slide-in-left 0.25s ease-out',
      },
    },
  },
  plugins: [],
};

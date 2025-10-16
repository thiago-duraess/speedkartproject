/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f7ff',
          100: '#e0efff',
          200: '#b8dfff',
          300: '#7cc7ff',
          400: '#36aeff',
          500: '#0091ff',
          600: '#0066cc',
          700: '#0054b3',
          800: '#004494',
          900: '#003575',
        },
      },
      boxShadow: {
        'soft': '0 2px 10px rgba(0, 102, 204, 0.05)',
        'medium': '0 4px 20px rgba(0, 102, 204, 0.1)',
      },
      animation: {
        'slide-in': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
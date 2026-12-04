/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cocoa: {
          950: '#1D0F0A',
          900: '#2B1810',
          800: '#3E2216',
          700: '#5C3524',
          600: '#784A35',
          500: '#946249',
          200: '#DEC9B8',
          100: '#EFE3D8',
        },
        cream: {
          50: '#FDFBF8',
          100: '#FBF7F2',
          200: '#F4ECE2',
          300: '#EBDCCB',
        },
        caramel: {
          400: '#E2AC6B',
          500: '#C88A3B',
          600: '#AE7228',
          700: '#8A561B',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 18px 45px -15px rgba(43, 24, 16, 0.14)',
        'luxury-lg': '0 28px 65px -18px rgba(43, 24, 16, 0.22)',
      },
    },
  },
  plugins: [],
};

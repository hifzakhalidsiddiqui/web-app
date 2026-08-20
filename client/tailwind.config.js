/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#070F1B',
          800: '#0B192C',
          700: '#1E3A8A',
          600: '#2563EB',
          50:  '#F0F4F8',
        },
        red: {
          700: '#B91C1C',
          600: '#DC2626',
          500: '#EF4444',
          50:  '#FEF2F2',
        }
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        // Vibrant celebratory palette
        primary: {
          50: '#fdf4f5',
          100: '#fbe8eb',
          200: '#f7d5d9',
          300: '#f1b5bc',
          400: '#e58b97',
          500: '#d55f71',
          600: '#c04257',
          700: '#a13144',
          800: '#862c3c',
          900: '#702835',
          950: '#3f121a',
        },
        accent: {
          gold: '#D4AF37', // metallic gold for graduation theme
          amber: '#F59E0B',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'bounce-subtle': 'bounceSubtle 2s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        }
      }
    },
  },
  plugins: [],
}

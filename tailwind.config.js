/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Italiana', 'Playfair Display', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        paper: {
          DEFAULT: '#F7F6F2',
          subtle: '#F2EFEB',
          card: '#FFFFFF',
          border: 'rgba(0, 0, 0, 0.08)',
        },
        sage: {
          50: '#F2F7F6',
          100: '#E3ECE9',
          200: '#C7DCD8',
          300: '#A1C5C1',
          400: '#7EABA6',
          500: '#5F928C',
          600: '#487570',
          700: '#385C58',
          800: '#2A4542',
          900: '#1C302E',
        },
        canvas: {
          DEFAULT: '#09090B',
          card: '#121215',
          border: 'rgba(255, 255, 255, 0.12)',
        }
      },
      letterSpacing: {
        widest: '0.15em',
        tightest: '-0.035em',
      },
      animation: {
        'fade-in': 'fadeIn 0.7s ease-out forwards',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        }
      }
    },
  },
  plugins: [],
}

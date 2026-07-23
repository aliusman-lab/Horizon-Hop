/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Night sky / deep indigo — dark mode base
        midnight: {
          950: '#070B14',
          900: '#0B1120',
          800: '#121a2e',
          700: '#1b2540',
        },
        // Warm sand — light mode base
        sand: {
          50: '#FBF8F2',
          100: '#F6F1E7',
          200: '#EDE4D3',
        },
        // Sunset coral — primary accent
        coral: {
          400: '#FF8A65',
          500: '#FF6B4A',
          600: '#E8532F',
        },
        // Ocean teal — secondary accent
        ocean: {
          400: '#2DD4CF',
          500: '#0EA5A4',
          600: '#0C8685',
        },
        // Compass gold — highlight
        gold: {
          300: '#F6D383',
          400: '#F2B84B',
          500: '#DE9E2D',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'sunset-gradient': 'linear-gradient(120deg, #FF6B4A 0%, #F2B84B 50%, #0EA5A4 100%)',
        'night-gradient': 'linear-gradient(160deg, #0B1120 0%, #121a2e 60%, #1b2540 100%)',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(11,17,32,0.18)',
        'soft-lg': '0 20px 60px -15px rgba(11,17,32,0.25)',
        glow: '0 0 0 1px rgba(255,255,255,0.06), 0 8px 30px rgba(255,107,74,0.25)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        shimmer: 'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
}

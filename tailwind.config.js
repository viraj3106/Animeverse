/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        arena: {
          bg: '#090B10',
          panel: '#11151E',
          surface: '#181E2B',
          border: '#232B3E',
          card: '#141A26',
        },
        player1: {
          DEFAULT: '#45A7FF',
          glow: 'rgba(69, 167, 255, 0.4)',
          dark: '#1e3a8a',
        },
        player2: {
          DEFAULT: '#FF5D63',
          glow: 'rgba(255, 93, 99, 0.4)',
          dark: '#881337',
        },
        victory: {
          DEFAULT: '#38C98A',
          glow: 'rgba(56, 201, 138, 0.4)',
        },
        universe: {
          mha: '#FFB800',
          jjk: '#9D4EDD',
          ds: '#06D6A0',
        }
      },
      fontFamily: {
        display: ['Impact', 'Teko', 'Cabinet Grotesk', 'sans-serif'],
        heading: ['Orbitron', 'Rajdhani', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-p1': '0 0 25px rgba(69, 167, 255, 0.35)',
        'glow-p2': '0 0 25px rgba(255, 93, 99, 0.35)',
        'glow-victory': '0 0 30px rgba(56, 201, 138, 0.45)',
        'arena-card': '0 10px 30px -10px rgba(0, 0, 0, 0.7)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'versus-clash': 'versusClash 0.6s ease-out forwards',
        'stat-bar': 'statBar 0.8s ease-out forwards',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        versusClash: {
          '0%': { transform: 'scale(2.5)', opacity: '0' },
          '70%': { transform: 'scale(0.9)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        statBar: {
          '0%': { width: '0%' },
        }
      }
    },
  },
  plugins: [],
}

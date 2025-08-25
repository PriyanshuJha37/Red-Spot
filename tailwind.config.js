/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          bg: '#0b0d17',
          'bg-dark': '#050709',
          cyan: '#00f7ff',
          pink: '#ff3c6f',
          amber: '#ffd166',
          purple: '#8b5cf6',
          'neon-blue': '#00d4ff',
          'neon-pink': '#ff0080',
        }
      },
      fontFamily: {
        'orbitron': ['Orbitron', 'monospace'],
        'audiowide': ['Audiowide', 'cursive'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'neon-flicker': 'neon-flicker 1.5s ease-in-out infinite alternate',
        'star-twinkle': 'star-twinkle 3s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 3s ease infinite',
        'tilt': 'tilt 10s infinite linear',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { 
            boxShadow: '0 0 20px rgba(0, 247, 255, 0.5)',
            transform: 'scale(1)'
          },
          '50%': { 
            boxShadow: '0 0 40px rgba(0, 247, 255, 0.8), 0 0 60px rgba(0, 247, 255, 0.3)',
            transform: 'scale(1.05)'
          },
        },
        'neon-flicker': {
          '0%': { 
            boxShadow: '0 0 5px rgba(0, 247, 255, 0.5), 0 0 10px rgba(0, 247, 255, 0.3), 0 0 15px rgba(0, 247, 255, 0.1)'
          },
          '100%': { 
            boxShadow: '0 0 10px rgba(0, 247, 255, 0.8), 0 0 20px rgba(0, 247, 255, 0.5), 0 0 30px rgba(0, 247, 255, 0.3)'
          },
        },
        'star-twinkle': {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'tilt': {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(360deg)' },
        },
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}

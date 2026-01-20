// tailwind.config.js
module.exports = {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        metro: {
          red: '#C3002F',
          green: '#008F4C',
          yellow: '#C3D600',
          dark: '#0f172a', // Slate 900
        },
        horror: {
          DEFAULT: '#0a0a0a',
          red: '#dc2626', // Blood red
          gray: '#27272a', // Zinc 800
        },
        bg: '#050505',
        card: '#121212',
      },
      fontFamily: {
        sans: ['Cairo', 'ui-sans-serif', 'system-ui'],
        display: ['Teko', 'sans-serif'],
        header: ['Oswald', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'flicker': 'flicker 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        flicker: {
          '0%, 19.999%, 22%, 62.999%, 64%, 64.999%, 70%, 100%': {
            opacity: '1',
          },
          '20%, 21.999%, 63%, 63.999%, 65%, 69.999%': {
            opacity: '0.4',
          },
        },
      }
    },
  },
  plugins: [],
}
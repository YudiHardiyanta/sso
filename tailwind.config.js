/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './views/**/*.ejs',
    './public/**/*.js'
  ],
  theme: {
    extend: {
      keyframes: {
        sniper: {
          '0%': { transform: 'scale(3)', opacity: '0' },
          '60%': { opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        }
      },
      animation: {
        sniper: 'sniper 1s ease-out forwards'
      }
    }
  },
  plugins: [],
}


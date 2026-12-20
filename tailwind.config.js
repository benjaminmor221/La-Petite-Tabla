/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F8F2E6',
        wine: '#762D40',
        chocolate: '#542D21',
        gold: '#B99860',
        olive: '#858B60',
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 0 rgba(185,152,96,.35), 0 18px 40px -22px rgba(84,45,33,.45)',
      },
    },
  },
  plugins: [],
}

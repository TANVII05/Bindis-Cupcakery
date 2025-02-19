/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6e524a',
        secondary: '#dc966c',
        tertiary: '#9f3140',
        accent: '#ffa68e',
        cream: '#ffeac5',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
//   theme: {
//     extend: {
//       colors: {
//         'pastel-blue': '#AEC6CF',
//         'pastel-purple': '#B39EB5',
//         'pastel-purple-dark': '#9A7FAF',
//         'pastel-yellow': '#FDFD96',
//         'pastel-pink': '#FFB7C5',
//         'pastel-green': '#77DD77',
//       },
//     },
//   },
//   variants: {},
//   plugins: [],
// };
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./nuxt.config.{js,ts}",
    "./app.vue",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00897B",
        secondary: "#7e25fe",
        dark: "#171717",
      },
      fontFamily: {
        sans: ["Inter", "Helvetica", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
  safelist: [
    'bg-violet-100', 'bg-green-100', 'bg-orange-100',
    'shadow-violet-300', 'shadow-green-300', 'shadow-orange-300'
  ]
};

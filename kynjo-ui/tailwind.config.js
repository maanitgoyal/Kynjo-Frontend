import colors from "tailwindcss/colors"

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: colors.purple,
        blue: colors.blue,
        gray: colors.gray,
        slate: colors.slate,
      },
    },
  },
  plugins: [],
}

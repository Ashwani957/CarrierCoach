// filepath: e:\NextJs\AICarrierCoach\carrier-coach\tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      backgroundImage: {
        "gradient-custom":
          "linear-gradient(to right, var(--tw-gradient-from), var(--tw-gradient-to))",
      },
    },
  },
  plugins: [],
};

// @ts-check

const { plugin } = require('nativewind');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'soil-brown': '#6A3B06',
        'farm-orange': '#F47C00',
        'sprout-green': '#8BC34A',
        'beige': '#FFF8E1',
        'light-beige': '#FFFCF5',
        'text-primary': '#2D1B06',
        'text-secondary': '#856A4B',
      },
      fontFamily: {
        inter: ["Inter_400Regular"],
        'inter-medium': ["Inter_500Medium"],
        'inter-semibold': ["Inter_600SemiBold"],
        'inter-bold': ["Inter_700Bold"],
      },
      borderRadius: {
        'card': '8px',
      }
    },
  },
  plugins: [],
};

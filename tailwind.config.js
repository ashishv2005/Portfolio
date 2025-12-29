/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563EBD9',    // Bright blue
        secondary: '#4A768F',    // Muted blue-grey
        dark: '#0C1429',         // Dark blue background
        darker: '#1E2943',       // Darker blue for elements
        white: '#FFFFFF',        // Pure white
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

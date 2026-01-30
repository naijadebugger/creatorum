/** @type {import('tailwindcss').Config} */
module.exports = {
  // 'content' replaces 'purge' in v3. This ensures Tailwind finds your classes.
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // This forces the browser to use SF Pro on Apple devices
        sans: [
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      colors: {
        brand: {
          mint: '#38E5A6',
          emerald: '#1A4C3A',
          dark: '#10b981',
          bg: '#F9FBFA',
        }
      },
    },
  },
  plugins: [],
}

// module.exports = {
//   purge: [],
//   darkMode: false, // or 'media' or 'class'
//   theme: {
//     extend: {},
//   },
//   variants: {
//     extend: {},
//   },
//   plugins: [],
// }

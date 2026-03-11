/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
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
      // --- ADD THESE SECTIONS BELOW ---
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-in-scale': {
          '0%': { 
            opacity: '0', 
            transform: 'scale(0.95) translateY(10px)' 
          },
          '100%': { 
            opacity: '1', 
            transform: 'scale(1) translateY(0)' 
          },
        }
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'fade-in-scale': 'fade-in-scale 0.3s ease-out forwards',
      }
      // --------------------------------
    },
  },
  plugins: [],
}

// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   // 'content' replaces 'purge' in v3. This ensures Tailwind finds your classes.
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {
//       fontFamily: {
//         // This forces the browser to use SF Pro on Apple devices
//         sans: [
//           'system-ui',
//           '-apple-system',
//           'BlinkMacSystemFont',
//           '"Segoe UI"',
//           'Roboto',
//           'Helvetica',
//           'Arial',
//           'sans-serif',
//         ],
//       },
//       colors: {
//         brand: {
//           mint: '#38E5A6',
//           emerald: '#1A4C3A',
//           dark: '#10b981',
//           bg: '#F9FBFA',
//         }
//       },
//     },
//   },
//   plugins: [],
// }

// // module.exports = {
// //   purge: [],
// //   darkMode: false, // or 'media' or 'class'
// //   theme: {
// //     extend: {},
// //   },
// //   variants: {
// //     extend: {},
// //   },
// //   plugins: [],
// // }

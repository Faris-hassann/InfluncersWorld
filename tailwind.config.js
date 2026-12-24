/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // One family drawn for both Arabic and Latin, so the two languages look like one brand.
        sans: ['"Alexandria Variable"', 'Tahoma', 'Arial', 'sans-serif'],
      },
      colors: {
        ink: { DEFAULT: '#1a1a1a', soft: '#55585e' },
        // Sampled from the logo. Used for actions and the speech-bubble frame only.
        brand: { DEFAULT: '#fa9d00', dark: '#e58f00', pale: '#fff3dd' },
        mist: '#f4f5f7',
        line: '#dfe2e6',
      },
      maxWidth: { page: '1200px', prose: '68ch' },
    },
  },
  plugins: [],
};

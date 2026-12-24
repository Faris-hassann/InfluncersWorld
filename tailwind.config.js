/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Cairo follows each Latin face, so Arabic letters always use Cairo.
        sans: ['"Plus Jakarta Sans Variable"', '"Cairo Variable"', 'Tahoma', 'Arial', 'sans-serif'],
        display: ['Poppins', '"Cairo Variable"', 'Tahoma', 'Arial', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      colors: {
        ink: { DEFAULT: '#1a1a1a', soft: '#5c564e' },
        // `ink` is the only gold dark enough for small text on white.
        gold: { light: '#e8b948', DEFAULT: '#d49a2a', dark: '#9e6b14', ink: '#8a5c12', pale: '#faf6eb' },
        mist: '#faf9f6',
        line: '#e5decb',
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(26, 26, 26, 0.06)',
        gold: '0 12px 40px -10px rgba(212, 154, 42, 0.45)',
      },
      maxWidth: { page: '1240px', prose: '68ch' },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // Every hover and state change on the site takes 0.3s.
      transitionDuration: { DEFAULT: '300ms' },
      fontFamily: {
        display: ['"Poppins"', '"Plus Jakarta Sans Variable"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans Variable"', '"Plus Jakarta Sans"', '"Poppins"', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        arabic: ['"Cairo"', 'Tahoma', 'Arial', 'sans-serif'],
      },
      colors: {
        charcoal: '#1A1A1A',
        ink: '#1A1A1A',
        gold: {
          light: '#E8B948',
          DEFAULT: '#D49A2A',
          dark: '#9E6B14',
          ink: '#8A5C12',
        },
        // Logo orange; `ink` is the readable shade for small text on white.
        brand: { DEFAULT: '#FCA004', ink: '#B85C00' },
        mist: '#FAF9F6',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(26, 26, 26, 0.12)',
        'gold-glow': '0 12px 40px -10px rgba(212, 154, 42, 0.45)',
        bento: '0 4px 24px -4px rgba(26, 26, 26, 0.06)',
        'os-window': '0 24px 70px -12px rgba(26, 26, 26, 0.28)',
      },
    },
  },
  plugins: [],
};

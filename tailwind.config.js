/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ocean: '#243949',
        'ocean-soft': '#2C3E50',
        moss: '#4A5D4E',
        'moss-soft': '#6B7F6F',
        sand: '#FDFCF8',
        'sand-warm': '#F5F0E8',
        ink: '#172019',
        muted: '#6F7C72',
        line: 'rgba(255,255,255,0.08)',
        'line-dark': 'rgba(23,32,25,0.12)',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Inter', 'Manrope', 'sans-serif'],
      },
      borderWidth: {
        DEFAULT: '1px',
      },
    },
  },
  plugins: [],
};

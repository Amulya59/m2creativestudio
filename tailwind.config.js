/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0d0c0a',       // Near-black deep charcoal
          card: '#161412',     // Rich dark card surface
          elevated: '#201d19', // Hover state surface
          border: '#2a2620',   // Muted border
          gold: '#c5a059',     // Editorial gold accent
          goldHover: '#d4af37',
          cream: '#f7f4ef',    // Cream white text
          muted: '#9e978b',    // Secondary text
          charcoal: '#1a1815'
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 25px -5px rgba(197, 160, 89, 0.25)',
        'luxe-card': '0 20px 40px -15px rgba(0, 0, 0, 0.7)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #c5a059 0%, #e6c378 50%, #b89146 100%)',
        'dark-overlay': 'linear-gradient(180deg, rgba(13, 12, 10, 0.4) 0%, rgba(13, 12, 10, 0.85) 75%, #0d0c0a 100%)',
      }
    },
  },
  plugins: [],
}

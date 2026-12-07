module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace']
      },
      colors: {
        coal: { 950:'#080808', 900:'#0d0d0d', 850:'#121212', 800:'#181818', 700:'#262626', 600:'#3a3a3a' },
        acid: { 300:'#e8ff8f', 400:'#d8ff3e', 500:'#c2f000', 600:'#a8d100' },
        bone: { 50:'#f7f6f1', 100:'#efeee7', 200:'#e3e2d9', 300:'#d2d1c6' }
      },
      fontSize: {
        '2xs': ['0.6875rem', '1rem'],
        xs: ['0.75rem', '1.2rem'],
        sm: ['0.875rem', '1.5rem'],
        base: ['1rem', '1.75rem'],
        lg: ['1.125rem', '1.85rem'],
        xl: ['1.25rem', '1.9rem'],
        '2xl': ['1.5rem', '2.1rem'],
        '3xl': ['1.875rem', '2.4rem'],
        '4xl': ['2.5rem', '3.1rem'],
        '5xl': ['3.5rem', '4.1rem'],
        '6xl': ['4.5rem', '5rem']
      }
    }
  },
  plugins: []
}

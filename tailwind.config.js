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
        'tree-brown': '#8B4513',
        'tree-trunk': '#654321',
        'leaf-green': '#228B22',
        'fruit-red': '#FF6B6B',
        'fruit-peach': '#FFDAB9',
        'sky-light': '#87CEEB',
        'grass-green': '#90EE90',
        'warm-bg': '#FFF8DC',
      },
      animation: {
        'sway': 'sway 3s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'fall': 'fall 8s linear infinite',
        'grow': 'grow 2s ease-out forwards',
      },
      keyframes: {
        sway: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fall: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(360deg)', opacity: '0' },
        },
        grow: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
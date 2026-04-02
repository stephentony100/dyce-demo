import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: '#c9a84c',
        'gold-light': '#e8c878',
        'gold-dim': '#7a6230',
        cream: '#f0ead8',
        'cream-dim': '#b8b09a',
        'p1-blue': '#2a6fd4',
        'p2-red': '#c23030',
        'site-black': '#06060a',
        'site-dark': '#111118',
        'site-mid': '#1a1a24',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans:  ['Syne', 'sans-serif'],
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
}
export default config

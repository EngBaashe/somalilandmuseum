import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Existing colors
        green: '#4A7C59',
        red: '#C8102E',
        white: '#FFFFFF',
        black: '#000000',
        // Additional colors for the museum theme
        'deep-green': '#1e3b2c',
        'beige': '#f5e6d3',
        'gold': '#c9a84c',
        'gold-dark': '#a07d3a',
        'charcoal': '#2c2c2c',
      },
      fontFamily: {
        serif: ['var(--font-playfair-display)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      spacing: {
        'safe-sm': 'clamp(1rem, 4vw, 1.5rem)',
        'safe-md': 'clamp(1.5rem, 6vw, 2.5rem)',
        'safe-lg': 'clamp(2rem, 8vw, 3.5rem)',
      },
      fontSize: {
        'responsive-h1': ['clamp(2rem, 8vw, 4.5rem)', { lineHeight: '1.2' }],
        'responsive-h2': ['clamp(1.5rem, 6vw, 3.5rem)', { lineHeight: '1.3' }],
        'responsive-h3': ['clamp(1.25rem, 4vw, 2.5rem)', { lineHeight: '1.4' }],
      },
      letterSpacing: {
        'tight-plus': '-0.02em',
        'normal-plus': '0.01em',
      },
      lineHeight: {
        'tight-heading': '1.1',
        'balanced': '1.6',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0a0a0f',
        'dark-surface': '#1a1a24',
        'dark-border': '#2a2a35',
        primary: {
          DEFAULT: '#8b5cf6', // roxo/violeta
          hover: '#7c3aed'
        },
        accent: {
          DEFAULT: '#10b981', // esmeralda/dourado
          hover: '#059669'
        }
      }
    },
  },
  plugins: [],
};

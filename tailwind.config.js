/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#0B0614',
        deepPurple: '#12091F',
        cardPurple: '#1B1030',
        purpleBorder: '#2D1B4D',
        accentPurple: '#8B35E8',
        secondaryPurple: '#B46BFF',
        mutedLavender: '#B9ADC9',
      },
    },
  },
  plugins: [],
};

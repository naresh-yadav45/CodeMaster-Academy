/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ink: '#0B1B33', muted: '#4B5B73', line: '#E3E8EF', soft: '#F6F8FB', brand: { DEFAULT: '#1D4ED8', dark: '#1E40AF', tint: '#EEF3FF' }, ok: '#0F7B4F', warn: '#B45309', bad: '#B42318' },
      fontFamily: { sans: ['Figtree', 'system-ui', 'sans-serif'], mono: ['"JetBrains Mono"', 'ui-monospace', 'Menlo', 'monospace'] },
    },
  },
  plugins: [],
};

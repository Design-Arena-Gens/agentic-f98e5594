import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './content/**/*.{md,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#0f172a',
        cobalt: '#2563eb',
        lavender: '#e0e7ff',
        mint: '#10b981'
      },
      fontFamily: {
        heading: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 40px rgba(37, 99, 235, 0.35)'
      }
    }
  },
  plugins: []
};

export default config;

import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Accent. `glow` is for light, shadows and decoration only: as text use
        // red-700 on light and red-400 on dark, which clear WCAG AA.
        red: {
          glow: '#ef4444',
        },
        amber: {
          glow: '#f59e0b',
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.24)',
        'glass-light': '0 8px 32px 0 rgba(0, 0, 0, 0.08)',
        glow: '0 0 40px -8px rgba(239, 68, 68, 0.35)',
        accent: '0 18px 48px -16px rgba(239, 68, 68, 0.45)',
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out forwards',
        rise: 'rise 0.8s cubic-bezier(0.16, 1, 0.3, 1) backwards',
        bob: 'bob 6s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 14s linear infinite',
        drift: 'drift 22s ease-in-out infinite',
        'gradient-x': 'gradient-x 6s ease infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        rise: {
          '0%': { transform: 'translateY(24px)' },
        },
        bob: {
          '50%': { transform: 'translateY(-8px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0%, 0%) scale(1)' },
          '33%': { transform: 'translate(12%, -10%) scale(1.15)' },
          '66%': { transform: 'translate(-10%, 12%) scale(0.9)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dream: {
          midnight: '#0a0e27',
          deep: '#0f1535',
          purple: '#1a0533',
          lavender: '#2d1b69',
          soft: '#f0e6ff',
          glow: '#b794f6',
          gold: '#ffd700',
          rose: '#ff6b9d',
          cyan: '#64ffda',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'fade-in': 'fade-in 0.5s ease-out',
        'slide-up': 'slide-up 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'dream-gradient': 'linear-gradient(135deg, #0a0e27 0%, #1a0533 50%, #0f1535 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(45,27,105,0.3) 0%, rgba(26,5,51,0.5) 100%)',
      },
    },
  },
  plugins: [],
}
export default config

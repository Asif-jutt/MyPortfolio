/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#09090f',
          secondary: '#111118',
          tertiary: '#1a1a24',
        },
        text: {
          primary: '#e2e8f0',
          secondary: '#94a3b8',
          muted: '#64748b',
        },
        accent: {
          cyan: '#06b6d4',
          'cyan-hover': '#22d3ee',
          emerald: '#10b981',
          purple: '#8b5cf6',
          orange: '#f97316',
          blue: '#3b82f6',
        },
        border: {
          subtle: '#2a2a35',
          hover: '#424250',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        xl: '20px',
      },
    },
  },
  plugins: [],
}

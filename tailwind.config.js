/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F9F7F0',
        beige: { DEFAULT: '#E5E0D6', niche: '#EFECE4', dark: '#D4CEC2' },
        terracotta: {
          DEFAULT: '#9A664D', dark: '#84553F', light: '#F3E8E2',
        },
        olive: {
          deep: '#4A4733', mid: '#7A825E', sage: '#A29E7A', light: '#EAECE2',
        },
        espresso: { DEFAULT: '#241E1B', muted: '#5D534D' },
        ink: '#000000',
      },
      fontFamily: {
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        nook: '0 18px 42px -14px rgba(36, 30, 27, 0.11)',
        card: '0 6px 22px -6px rgba(36, 30, 27, 0.06)',
        niche: 'inset 0 2px 18px rgba(154, 102, 77, 0.09)',
      },
      keyframes: {
        popSoft: {
          '0%': { transform: 'scale(0.95) translateY(8px)', opacity: 0 },
          '100%': { transform: 'scale(1) translateY(0)', opacity: 1 },
        },
      },
      animation: { pop: 'popSoft .28s cubic-bezier(0.16,1,0.3,1) forwards' },
    },
  },
  plugins: [],
};
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          rose: '#A83B48',
          terracotta: '#C86655',
          gold: '#C58A3A',
          blush: '#F9EFE9',
          ivory: '#FBF7F2',
          sand: '#F3E5DC',
          espresso: '#2B1B1E',
          muted: '#6E5A5E',
          sage: '#486F5B',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 35px -15px rgba(43, 27, 30, 0.08)',
        card: '0 4px 20px -8px rgba(43, 27, 30, 0.06)',
        float: '0 18px 40px -14px rgba(168, 59, 72, 0.22)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.35s ease-out forwards',
        slideInRight: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
};

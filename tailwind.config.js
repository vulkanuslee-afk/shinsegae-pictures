/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#F8FAFC',
          card: '#FFFFFF',
          navy: '#0F172A',
          navyLight: '#1E293B',
          gold: '#C8A97E',
          goldDark: '#A8895E',
          goldSoft: '#FBF7F0',
        },
      },
      fontFamily: {
        sans: [
          '"Pretendard Variable"',
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Apple SD Gothic Neo"',
          '"Malgun Gothic"',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.04)',
        premium: '0 20px 45px -15px rgba(15, 23, 42, 0.16)',
      },
    },
  },
  plugins: [],
};

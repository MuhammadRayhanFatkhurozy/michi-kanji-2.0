/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      keyframes: {
        quizShake: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '20%': { transform: 'translate3d(-7px, 0, 0)' },
          '40%': { transform: 'translate3d(7px, 0, 0)' },
          '60%': { transform: 'translate3d(-5px, 0, 0)' },
          '80%': { transform: 'translate3d(4px, 0, 0)' },
        },
        quizCorrectPulse: {
          '0%': { transform: 'scale(1)' },
          '45%': { transform: 'scale(1.03)' },
          '100%': { transform: 'scale(1)' },
        },
        checkAppear: {
          '0%': { opacity: '0', transform: 'scale(0)' },
          '70%': { opacity: '1', transform: 'scale(1.15)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        streakPop: {
          '0%': { transform: 'scale(1)' },
          '45%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' },
        },
        quizEnterRight: {
          '0%': { opacity: '0', transform: 'translate3d(24px, 0, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        quizEnterLeft: {
          '0%': { opacity: '0', transform: 'translate3d(-24px, 0, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        modalPop: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideUpReveal: {
          '0%': { opacity: '0', transform: 'translate3d(0, 12px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        pageFade: {
          '0%': { opacity: '0', transform: 'translate3d(0, 6px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
      },
      animation: {
        'quiz-shake': 'quizShake 0.36s ease-out both',
        'quiz-correct-pulse': 'quizCorrectPulse 0.34s ease-out both',
        'check-appear': 'checkAppear 0.28s ease-out both',
        'streak-pop': 'streakPop 0.28s ease-out both',
        'quiz-enter-right': 'quizEnterRight 0.24s ease-out both',
        'quiz-enter-left': 'quizEnterLeft 0.24s ease-out both',
        'modal-pop': 'modalPop 0.22s ease-out both',
        'slide-up-reveal': 'slideUpReveal 0.24s ease-out both',
        'page-fade': 'pageFade 0.25s ease-out both',
      },
    },
  },
  plugins: [],
};

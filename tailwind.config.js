/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        roboto: ['"Roboto"', 'sans-serif'],
        "roboto-mono": ['"Roboto Mono"', 'monospace'],
      },
      colors: {
        dark: {
          bg: '#141413',
          card: '#1C1B18',
          cardHover: '#23221E',
          border: '#242320',
          borderLight: '#2E2C28',
          text: '#F3F2EE',
          muted: '#9E9C94',
          subtle: '#6A6862'
        },
        light: {
          bg: '#FAF9F5',
          card: '#FFFFFF',
          cardHover: '#F4F2EC',
          border: '#E8E6DF',
          borderLight: '#DCDAD3',
          text: '#191817',
          muted: '#6B6860',
          subtle: '#9A9790'
        },
        accent: {
          amber: '#E5983A',
          amberDark: '#D97706',
          amberGlow: 'rgba(229, 152, 58, 0.15)',
        }
      },
      boxShadow: {
        'glow': '0 0 40px -10px rgba(229, 152, 58, 0.25)',
        'pill': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
}

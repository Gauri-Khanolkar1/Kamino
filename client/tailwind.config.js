/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cityAmber:   '#F5A623',
        cityBlue:    '#4A9EFF',
        citySafe:    '#3DD68C',
        cityAlert:   '#FF6B6B',
        citySurface: '#1C1C24',
        cityElevated:'#252530',
        cityBg:      '#0F0F14',
        cityMuted:   '#8888A0',
        cityText:    '#F2F2F5',
      },
    },
  },
  plugins: [],
}

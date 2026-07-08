/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F6F8F8',
        ink: '#1C2B3A',
        turquoise: {
          DEFAULT: '#1B7A75',
          dark: '#125350',
          light: '#E3F2F1'
        },
        ochre: '#C68B3D',
        muted: '#5B6B76'
      },
      fontFamily: {
        display: ['"IBM Plex Serif"', 'serif'],
        body: ['"IBM Plex Sans"', 'sans-serif']
      }
    }
  },
  plugins: []
}

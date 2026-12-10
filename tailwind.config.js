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
        darkBg: '#070a12',
        cardBg: '#0f172a',
        // Paleta de acento única de la interfaz: azul eléctrico.
        electric: {
          50: '#eaf1ff',
          100: '#d4e3ff',
          200: '#a9c8ff',
          300: '#7dacff',
          400: '#4d8dff',
          500: '#0066ff',
          600: '#0052cc',
          700: '#003d99',
          800: '#002e73',
          900: '#001f4d',
          950: '#00122e',
        },
      },
      animation: {
        'spin-slow': 'spin 6s linear infinite',
      },
    },
  },
  plugins: [],
}

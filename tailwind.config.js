/** Konfiguration wie bisher im <script> der Seiten (Play-CDN), jetzt für den Build. */
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        logo: ['Urbanist', 'sans-serif'],
      },
      colors: {
        osmera: {
          dark: '#0f172a',
          darker: '#020617',
          light: '#f8fafc',
          blue: '#0284c7',
          bluelight: '#e0f2fe',
          accent: '#38bdf8',
        },
      },
    },
  },
};

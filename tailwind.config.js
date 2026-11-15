/**
 * Tailwind-Konfiguration fuer osmera.de (Tailwind CSS v3.4.x).
 * Uebernommen aus dem frueheren Inline-Block "tailwind.config" der drei Seiten.
 * Bauen: siehe BAUEN.md
 */
module.exports = {
  content: ['./*.html', './js/*.js'],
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

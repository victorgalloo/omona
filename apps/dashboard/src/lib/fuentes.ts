import localFont from 'next/font/local';

/**
 * Letra de cartel: Sofia Sans Extra Condensed (OFL; licencia en `src/app/fonts/`), la del titular de la serie de
 * anuncios. En el sitio solo la usa el h1 del héroe de la portada (`--font-cartel`). Recorte latino, variable.
 */
export const cartel = localFont({
  src: '../app/fonts/SofiaSansExtraCondensed-latin.woff2',
  weight: '1 1000',
  display: 'swap',
  variable: '--font-cartel',
  fallback: ['Arial Narrow', 'Impact', 'sans-serif'],
});

import localFont from 'next/font/local';

/**
 * Letra de cartel: Sofia Sans Extra Condensed (OFL; licencia en `src/app/fonts/`), la del titular de la serie de
 * anuncios. Desde el sistema «Trama» (12-dic-2026) la carga `app/layout.tsx` en <html> y la usan los h1 y h2 de todo
 * el marketing (`--font-cartel`). Recorte latino, variable.
 */
export const cartel = localFont({
  src: '../app/fonts/SofiaSansExtraCondensed-latin.woff2',
  weight: '1 1000',
  display: 'swap',
  variable: '--font-cartel',
  fallback: ['Arial Narrow', 'Impact', 'sans-serif'],
});

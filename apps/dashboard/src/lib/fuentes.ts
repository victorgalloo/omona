import localFont from 'next/font/local';

/**
 * La letra del sitio: D-DIN (Datto Inc., SIL OFL 1.1; licencia en `src/app/fonts/D-DIN-OFL.txt`), en 400 y 700 y nada
 * más. Son los archivos web originales: «D-DIN» es nombre reservado, así que no se recortan ni se modifican.
 */
export const dDin = localFont({
  src: [
    { path: '../app/fonts/D-DIN.woff2', weight: '400', style: 'normal' },
    { path: '../app/fonts/D-DIN-Bold.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-d-din',
  adjustFontFallback: 'Arial',
});

/**
 * Signos dibujados por Omona que D-DIN no trae (→ ← ↓ ↗ ✓ ★ ☐ − ≈ …), con su mismo grueso. Va detrás de D-DIN: solo
 * entra donde falta un signo, nunca a media palabra.
 */
export const signos = localFont({
  src: [
    { path: '../app/fonts/OmonaSignos.woff2', weight: '400', style: 'normal' },
    { path: '../app/fonts/OmonaSignos-Bold.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-signos',
  adjustFontFallback: false,
});

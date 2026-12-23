import localFont from 'next/font/local';

/**
 * Letras de las tres secciones de equipo de la portada. Las tres son OFL (licencias en `src/app/fonts/`), recorte
 * latino y variables donde hace falta. Sin precarga: ninguna se ve en la primera pantalla.
 * Los rótulos técnicos usan Geist Mono, que el sitio ya carga.
 */
export const inter = localFont({
  src: '../../app/fonts/Inter-latin.woff2',
  weight: '300 600',
  display: 'swap',
  preload: false,
  variable: '--letra-inter',
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
});

export const manrope = localFont({
  src: '../../app/fonts/Manrope-latin.woff2',
  weight: '400 500',
  display: 'swap',
  preload: false,
  variable: '--letra-manrope',
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
});

export const garamond = localFont({
  src: '../../app/fonts/EBGaramond-latin.woff2',
  weight: '400',
  display: 'swap',
  preload: false,
  variable: '--letra-garamond',
  adjustFontFallback: 'Times New Roman',
  fallback: ['Iowan Old Style', 'Georgia', 'serif'],
});

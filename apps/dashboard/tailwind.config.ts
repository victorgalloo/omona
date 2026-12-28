import type { Config } from 'tailwindcss';
import tailwindcssAnimate from 'tailwindcss-animate';

/** Negro, estrella y sus dos apoyos. No hay color de acento: el azul de Omona vive como luz dentro de las imágenes. */
/* Por variable, para que una sección en blanco (`data-tema`) cambie de tinta con las mismas clases. */
const NEGRO = 'rgb(var(--ink-rgb) / <alpha-value>)'; // #000000
const ESTRELLA = 'rgb(var(--bone-rgb) / <alpha-value>)'; // #f0f0fa
const TENUE = 'rgb(var(--tenue-rgb) / <alpha-value>)'; // #b4b4c0: texto secundario: 10.2:1 sobre negro
const LINEA = 'rgb(var(--linea-rgb) / <alpha-value>)'; // #545457: filetes entre renglones y contornos de panel; nunca texto
const CONTROL = 'rgb(var(--control-rgb) / <alpha-value>)'; // #8a8a94: contorno de lo que se toca: 6.1:1

/** Nombres heredados (papel, tinta, eléctrico…). Ya no distinguen color: distinguen si es texto o fondo. */
const TINTAS = [
  'white', 'black', 'tinta', 'azul', 'azul-fuerte', 'azul-boton', 'hierro', 'cuerpo', 'charcoal', 'obsidian', 'electrico',
  'noche', 'lavanda', 'bruma', 'escarcha', 'lienzo', 'paper', 'verde', 'naranja',
];
const METADATOS = ['lavanda-meta', 'grafito', 'graphite', 'slate', 'stone', 'smoke', 'acero', 'ceniza', 'ash'];
const FILETES = ['linea', 'hair', 'noche', 'electrico', 'lavanda', 'white', 'black', 'obsidian'];

const config: Config = {
  content: process.env.OMONA_EDGE_BUILD === '1' ? require('./edge/contenido.cjs')() : [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'rgb(var(--background-rgb) / <alpha-value>)',
        foreground: 'rgb(var(--foreground-rgb) / <alpha-value>)',
        surface: {
          DEFAULT: 'var(--surface)',
          2: 'var(--surface-2)',
          elevated: 'var(--surface-elevated)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        border: {
          DEFAULT: 'var(--border)',
          hover: 'var(--border-hover)',
        },
        // La línea de 1px de la home. Más tenue que --border porque ahí se
        // repite cada 64px; al valor de --border la retícula tapa el texto.
        hairline: 'var(--hairline)',
        'accent-green': 'var(--accent-green)',
        'accent-link': 'var(--accent-link)',
        // Pigmento de marca. Los neones son color de FONDO (texto negro
        // encima) o texto sobre negro — nunca texto sobre fondo claro.
        // scripts/check-contrast.mjs lo verifica.
        // Forma rgb(<canales> / <alpha-value>) y no var() plano: es la única
        // que deja usar el modificador de opacidad (`text-bone/60`). Con var()
        // Tailwind lo descarta en silencio y el color cae al heredado.
        ink: 'rgb(var(--ink-rgb) / <alpha-value>)',
        bone: 'rgb(var(--bone-rgb) / <alpha-value>)',
        neon: {
          lime: 'rgb(var(--neon-lime-rgb) / <alpha-value>)',
          yellow: 'rgb(var(--neon-yellow-rgb) / <alpha-value>)',
          cyan: 'rgb(var(--neon-cyan-rgb) / <alpha-value>)',
          magenta: 'rgb(var(--neon-magenta-rgb) / <alpha-value>)',
          orange: 'rgb(var(--neon-orange-rgb) / <alpha-value>)',
        },
        electric: 'rgb(var(--electric-blue-rgb) / <alpha-value>)',
        // Contextuales: los pone <Band> en su envoltorio, de modo que un hijo
        // escribe border-band / text-band y hereda el par correcto de la banda
        // en la que vive, sin poder equivocarse de combinación.
        band: {
          DEFAULT: 'rgb(var(--band-fg-rgb) / <alpha-value>)',
          bg: 'rgb(var(--band-bg-rgb) / <alpha-value>)',
          fg: 'rgb(var(--band-fg-rgb) / <alpha-value>)',
          muted: 'var(--band-muted)',
          accent: 'var(--band-accent)',
        },
        // «Base negra» (DESIGN_SYSTEM.md, 23-dic-2026). Los nombres viejos quedan como ALIAS: como texto, ícono o
        // línea valen estrella (o tenue si eran metadatos) y como fondo valen negro (ver `backgroundColor`).
        ...Object.fromEntries(TINTAS.map((n) => [n, ESTRELLA])),
        ...Object.fromEntries(METADATOS.map((n) => [n, TENUE])),
        terminal: { red: ESTRELLA, yellow: ESTRELLA, green: ESTRELLA },
        estrella: ESTRELLA,
        tenue: TENUE,
        info: {
          DEFAULT: 'var(--info)',
          muted: 'var(--info-muted)',
        },
        warning: {
          DEFAULT: 'var(--warning)',
          muted: 'var(--warning-muted)',
        },
        success: {
          DEFAULT: 'var(--success)',
          muted: 'var(--success-muted)',
        },
        error: {
          DEFAULT: 'var(--error)',
          muted: 'var(--error-muted)',
        },
        primary: {
          DEFAULT: 'var(--foreground)',
          foreground: 'var(--background)',
        },
        secondary: {
          DEFAULT: 'var(--surface)',
          foreground: 'var(--foreground)',
        },
        destructive: {
          DEFAULT: 'var(--error)',
          foreground: 'var(--background)',
        },
        card: {
          DEFAULT: 'var(--surface)',
          foreground: 'var(--foreground)',
        },
        popover: {
          DEFAULT: 'var(--surface)',
          foreground: 'var(--foreground)',
        },
        input: 'var(--border)',
        'border-strong': 'var(--border-strong)',
        ring: 'var(--info)',
      },
      backgroundColor: Object.fromEntries([...TINTAS, ...METADATOS].map((n) => [n, NEGRO])),
      borderColor: { ...Object.fromEntries(FILETES.map((n) => [n, LINEA])), control: CONTROL },
      // Radio 4 en lo que lleva contorno; 32 solo en píldoras.
      borderRadius: {
        DEFAULT: '4px', sm: '4px', md: '4px', lg: '4px', xl: '4px', '2xl': '4px', '3xl': '4px', nav: '4px', campo: '4px', bloque: '4px',
        pildora: '32px',
      },
      // Una sola letra: D-DIN en 400 y 700. `OmonaSignos` solo trae las flechas, palomitas y signos que D-DIN no dibuja.
      fontFamily: {
        cartel: ['var(--font-sistema)'],
        sans: ['var(--font-sistema)'],
        mono: ['var(--font-sistema)'],
      },
      fontWeight: {
        thin: '400', extralight: '400', light: '400', normal: '400', medium: '400',
        titular: '700', semibold: '700', bold: '700', extrabold: '700', black: '700',
      },
      letterSpacing: { tighter: '0.02em', tight: '0.02em', normal: '0.02em' },
      fontSize: {
        // Nada que se lea baja de 16 px; menú, rótulos y botones, de 14.
        base: ['16px', { lineHeight: '1.6', letterSpacing: '0.02em' }],
        label: ['16px', { lineHeight: '1.6', letterSpacing: '0.02em' }],
        body: ['17px', { lineHeight: '1.65', letterSpacing: '0.02em' }],
        sub: ['19px', { lineHeight: '1.5', letterSpacing: '0.02em', fontWeight: '400' }],
        'titular-chico': ['20px', { lineHeight: '1.3', letterSpacing: '0.02em', fontWeight: '700' }],
        titular: ['clamp(24px, 2.5vw, 36px)', { lineHeight: '1.15', letterSpacing: '0.02em', fontWeight: '700' }],
        'display-sm': ['clamp(28px, 3vw, 42px)', { lineHeight: '1.12', letterSpacing: '0.02em', fontWeight: '700' }],
        display: ['clamp(30px, 3.4vw, 48px)', { lineHeight: '1.1', letterSpacing: '0.02em', fontWeight: '700' }],
        'display-lg': ['clamp(30px, 3.4vw, 48px)', { lineHeight: '1.1', letterSpacing: '0.02em', fontWeight: '700' }],
        'display-hero': ['clamp(34px, 4.4vw, 64px)', { lineHeight: '1.08', letterSpacing: '0.02em', fontWeight: '700' }],
      },
      // Sin sombras ni brillos: `shadow-*` solo dibuja el contorno de 1 px.
      boxShadow: {
        DEFAULT: 'none', sm: 'none', md: 'none', lg: 'none', xl: 'none', '2xl': 'none', inner: 'none', elevated: 'none',
        ...Object.fromEntries(['subtle', 'card', 'anillo', 'ring', 'ghost'].map((n) => [n, `0 0 0 1px ${LINEA}`])),
        ...Object.fromEntries(['card-hover', 'anillo-fuerte', 'focus-green', 'foco'].map((n) => [n, `0 0 0 1px ${ESTRELLA}`])),
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        // La barra de carga la usaba desde siempre vía animate-[shimmer_...],
        // pero el keyframe nunca existió: se quedaba congelada a media barra.
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        float: 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulse-subtle 2s ease-in-out infinite',
        shimmer: 'shimmer 1.2s ease-in-out infinite',
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;

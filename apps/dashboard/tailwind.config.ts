import type { Config } from 'tailwindcss';
import tailwindcssAnimate from 'tailwindcss-animate';

const config: Config = {
  content: [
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
        // El verde es el único color: ✓ y confirmaciones.
        terminal: {
          red: '#ebebeb',
          yellow: '#ebebeb',
          green: '#297a3a',
        },
        // Sistema «Papel» (DESIGN_SYSTEM.md §2). Los nombres viejos quedan
        // como alias para que nada cambie de clase: `azul` y `azul-boton` ya
        // no son azules, son la tinta (ligas y botón lleno).
        azul: '#171717',
        'azul-fuerte': '#4d4d4d',
        'azul-boton': '#171717',
        tinta: '#171717',
        hierro: '#4d4d4d',
        cuerpo: '#4d4d4d',
        grafito: '#666666',
        acero: '#8f8f8f',
        ceniza: '#c9c9c9',
        linea: '#ebebeb',
        control: '#ebebeb',
        bruma: '#fafafa',
        escarcha: '#fafafa',
        lienzo: '#fafafa',
        verde: '#297a3a',
        naranja: '#9a4a00',
        paper: '#fafafa',
        hair: '#ebebeb',
        ash: '#8f8f8f',
        smoke: '#666666',
        graphite: '#666666',
        slate: '#666666',
        stone: '#666666',
        charcoal: '#4d4d4d',
        obsidian: '#171717',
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
          foreground: '#FFFFFF',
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
      // Radio 6 en tarjetas, botones, campos y paneles; 4 en piezas chicas;
      // `rounded-full` solo para puntos de estado.
      borderRadius: {
        DEFAULT: '6px',
        sm: '4px',
        md: '6px',
        lg: '6px',
        xl: '6px',
        '2xl': '6px',
        '3xl': '6px',
        nav: '6px',
        campo: '6px',
        bloque: '6px',
      },
      // Geist Sans para leer; Geist Mono para sellar (rótulos, cejas,
      // metadatos, pasos numerados y paneles).
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'Arial', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'SF Mono', 'Menlo', 'monospace'],
      },
      // Titulares en 450 (los fuerza globals.css en .md); `font-medium` y
      // `font-semibold` valen 500: nada pasa de ahí salvo `font-bold`.
      fontWeight: {
        titular: '450',
        medium: '500',
        semibold: '500',
      },
      fontSize: {
        // Nada que se lea baja de 16 px. `text-base` es el rótulo / meta.
        base: ['16px', { lineHeight: '1.5', letterSpacing: '0' }],
        label: ['16px', { lineHeight: '1.5', letterSpacing: '0' }],
        body: ['16px', { lineHeight: '1.6', letterSpacing: '0' }],
        sub: ['20px', { lineHeight: '1.4', letterSpacing: '-0.01em' }],
        'titular-chico': ['24px', { lineHeight: '1.15', letterSpacing: '-0.035em' }],
        titular: ['clamp(30px, 3.6vw, 40px)', { lineHeight: '1.08', letterSpacing: '-0.05em' }],
        'display-sm': ['clamp(34px, 4.6vw, 48px)', { lineHeight: '1.05', letterSpacing: '-0.05em' }],
        'display': ['clamp(40px, 6vw, 72px)', { lineHeight: '1', letterSpacing: '-0.06em' }],
        'display-lg': ['clamp(40px, 6vw, 72px)', { lineHeight: '1', letterSpacing: '-0.06em' }],
        'display-hero': ['clamp(40px, 6vw, 72px)', { lineHeight: '1', letterSpacing: '-0.06em' }],
      },
      // Sin sombras de elevación. Queda el anillo fino de 1 px (tarjetas) y
      // el anillo de foco en tinta.
      boxShadow: {
        DEFAULT: 'none',
        sm: 'none',
        md: 'none',
        lg: 'none',
        xl: 'none',
        '2xl': 'none',
        inner: 'none',
        subtle: '0 0 0 1px rgba(0,0,0,.08)',
        card: '0 0 0 1px rgba(0,0,0,.08)',
        'card-hover': '0 0 0 1px rgba(0,0,0,.32)',
        anillo: '0 0 0 1px rgba(0,0,0,.08)',
        elevated: 'none',
        ring: '0 0 0 1px rgba(0,0,0,.08)',
        ghost: '0 0 0 1px #ebebeb',
        'focus-green': '0 0 0 2px #171717',
        foco: '0 0 0 2px #171717',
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

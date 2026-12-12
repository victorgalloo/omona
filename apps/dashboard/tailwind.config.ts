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
        // Sistema «Trama» (DESIGN_SYSTEM.md, 12-dic-2026): una sola familia de azul sobre papel gris claro. Los
        // nombres viejos quedan como ALIAS para que nada cambie de clase: `azul`, `obsidian`, `charcoal`… son la
        // tinta azul marino; `linea`/`hair` son el eléctrico de 1 px; `grafito`/`stone`… son el azul de metadatos.
        // Sin verdes de estado: `verde` y `terminal.green` son el eléctrico; `naranja` es la tinta.
        terminal: {
          red: '#000000',
          yellow: '#000000',
          green: '#1414E6',
        },
        // Ni negro puro: `text-black` / `bg-black` también son la tinta.
        black: '#000000',
        tinta: '#000000',
        azul: '#000000',
        'azul-fuerte': '#000000',
        'azul-boton': '#000000',
        hierro: '#000000',
        cuerpo: '#000000',
        charcoal: '#000000',
        obsidian: '#000000',
        // El acento: botones, h2 de sección, ligas, rótulos «//», marco y líneas (8.3:1 sobre papel).
        electrico: '#1414E6',
        // Paneles oscuros. Sobre noche NUNCA va eléctrico (2.0:1): rótulos y bordes en lavanda o blanco.
        noche: '#000000',
        // Paneles de arte, píldora «aviso», rótulos y bordes sobre noche.
        lavanda: '#FFFFFF',
        // Metadatos sobre noche.
        'lavanda-meta': '#FFFFFF',
        // Solo metadatos (fecha, fuente, pie legal): 8.8:1 sobre papel.
        grafito: '#000000',
        graphite: '#000000',
        slate: '#000000',
        stone: '#000000',
        smoke: '#000000',
        // Acero, ceniza y ash solo pintan la barra de desplazamiento.
        acero: '#FFFFFF',
        ceniza: '#FFFFFF',
        ash: '#FFFFFF',
        // Toda línea de 1 px.
        linea: '#1414E6',
        control: '#1414E6',
        hair: '#1414E6',
        // Paneles de medio tono (sección alterna).
        bruma: '#FFFFFF',
        escarcha: '#FFFFFF',
        // El papel: fondo de toda página.
        lienzo: '#FFFFFF',
        paper: '#FFFFFF',
        verde: '#1414E6',
        naranja: '#000000',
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
      // Radio 3 en tarjetas, botones, campos y paneles; 2 en piezas chicas (`sm`);
      // `rounded-full` solo para puntos de estado y el botón de WhatsApp.
      borderRadius: {
        DEFAULT: '3px',
        sm: '2px',
        md: '3px',
        lg: '3px',
        xl: '3px',
        '2xl': '3px',
        '3xl': '3px',
        nav: '3px',
        campo: '3px',
        bloque: '3px',
      },
      // Geist Sans para leer; Geist Mono para sellar (rótulos, cejas,
      // metadatos, pasos numerados y paneles); la condensada de cartel para h1 y h2.
      fontFamily: {
        cartel: ['var(--font-cartel)', '"Arial Narrow"', 'Impact', 'sans-serif'],
        sans: ['var(--font-geist-sans)', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'Arial', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'SF Mono', 'Menlo', 'monospace'],
      },
      // Titulares en la condensada a 500 (los fija globals.css en .md); `font-medium` vale
      // 500 (énfasis, enlaces de la barra) y `font-semibold` 600 (títulos de tarjeta).
      fontWeight: {
        titular: '500',
        medium: '500',
        semibold: '600',
      },
      fontSize: {
        // Nada que se lea baja de 16 px. `text-base` es el rótulo / meta.
        base: ['16px', { lineHeight: '1.5', letterSpacing: '0' }],
        label: ['16px', { lineHeight: '1.5', letterSpacing: '0' }],
        body: ['16px', { lineHeight: '1.6', letterSpacing: '0' }],
        // Subtítulo / frase bajo un titular: 450, en tinta (el color lo pone quien lo usa).
        sub: ['20px', { lineHeight: '1.4', letterSpacing: '-0.01em', fontWeight: '450' }],
        'titular-chico': ['24px', { lineHeight: '1.15', letterSpacing: '-0.035em', fontWeight: '600' }],
        // Titulares en la condensada (globals.css les pone la familia): un paso más grandes que en Geist, 500, −0.01em.
        titular: ['clamp(44px, 6vw, 84px)', { lineHeight: '0.95', letterSpacing: '-0.01em', fontWeight: '500' }],
        'display-sm': ['clamp(44px, 5.8vw, 64px)', { lineHeight: '0.98', letterSpacing: '-0.01em', fontWeight: '500' }],
        'display': ['clamp(52px, 7.6vw, 96px)', { lineHeight: '0.95', letterSpacing: '-0.01em', fontWeight: '500' }],
        'display-lg': ['clamp(52px, 7.6vw, 96px)', { lineHeight: '0.95', letterSpacing: '-0.01em', fontWeight: '500' }],
        'display-hero': ['clamp(56px, 8.4vw, 112px)', { lineHeight: '0.95', letterSpacing: '-0.01em', fontWeight: '500' }],
      },
      // Sin sombras de elevación. Queda el contorno eléctrico de 1 px (tarjetas),
      // que engorda a 2 px al pasar el cursor, y el anillo de foco en eléctrico.
      boxShadow: {
        DEFAULT: 'none',
        sm: 'none',
        md: 'none',
        lg: 'none',
        xl: 'none',
        '2xl': 'none',
        inner: 'none',
        subtle: '0 0 0 1px #1414E6',
        card: '0 0 0 1px #1414E6',
        'card-hover': '0 0 0 2px #1414E6',
        anillo: '0 0 0 1px #1414E6',
        'anillo-fuerte': '0 0 0 2px #1414E6',
        elevated: 'none',
        ring: '0 0 0 1px #1414E6',
        ghost: '0 0 0 1px #1414E6',
        'focus-green': '0 0 0 2px #1414E6',
        foco: '0 0 0 2px #1414E6',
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

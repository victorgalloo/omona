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
        // El verde ya no es acento: solo estado (✓, merged).
        terminal: {
          red: '#d6d6d6',
          yellow: '#d6d6d6',
          green: '#1a7f37',
        },
        // Sistema «Galería» (DESIGN_SYSTEM.md §2). Los nombres viejos quedan
        // como alias para que nada cambie de clase. `azul` es el de las
        // ligas; el botón lleno usa `azul-boton` (clase .btn-fill).
        azul: '#0066cc',
        'azul-fuerte': '#004f9e',
        'azul-boton': '#0071e3',
        tinta: '#1d1d1f',
        hierro: '#1d1d1f',
        grafito: '#707070',
        acero: '#86868b',
        linea: '#d6d6d6',
        control: '#e6e6e8',
        bruma: '#f5f5f7',
        escarcha: '#fafafc',
        naranja: '#b64400',
        paper: '#ffffff',
        hair: '#d6d6d6',
        ash: '#86868b',
        smoke: '#707070',
        graphite: '#707070',
        slate: '#707070',
        stone: '#707070',
        charcoal: '#1d1d1f',
        obsidian: '#1d1d1f',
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
      // Tarjetas y bloques 28, paneles chicos 20, campos 24 (rounded-campo),
      // piezas chicas 12; botones y etiquetas en píldora con `rounded-full`.
      borderRadius: {
        DEFAULT: '12px',
        sm: '12px',
        md: '12px',
        lg: '20px',
        xl: '20px',
        '2xl': '28px',
        '3xl': '28px',
        nav: '12px',
        campo: '24px',
        bloque: '28px',
      },
      // Una sola familia: la del sistema, con Inter de respaldo. Geist Mono
      // queda solo para código real.
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Text"',
          '"SF Pro Display"',
          'var(--font-inter)',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
        mono: ['var(--font-geist-mono)', 'SF Mono', 'Menlo', 'monospace'],
      },
      // Titulares en 600 y cuerpo en 400: `font-medium` vale 600.
      fontWeight: {
        medium: '600',
      },
      fontSize: {
        // Nada que se lea baja de 16 px. `text-base` es el rótulo / meta.
        base: ['16px', { lineHeight: '1.35', letterSpacing: '-0.2px' }],
        label: ['16px', { lineHeight: '1.35', letterSpacing: '-0.2px' }],
        body: ['17px', { lineHeight: '1.47', letterSpacing: '-0.374px' }],
        sub: ['21px', { lineHeight: '1.24', letterSpacing: '0.231px' }],
        'titular-chico': ['28px', { lineHeight: '1.14', letterSpacing: '0.196px' }],
        titular: ['clamp(32px, 3.4vw, 40px)', { lineHeight: '1.1', letterSpacing: '0' }],
        'display-sm': ['clamp(34px, 4.6vw, 48px)', { lineHeight: '1.08', letterSpacing: '-0.003em' }],
        'display': ['clamp(40px, 6.6vw, 80px)', { lineHeight: '1.05', letterSpacing: '-0.015em' }],
        'display-lg': ['clamp(40px, 6.6vw, 80px)', { lineHeight: '1.05', letterSpacing: '-0.015em' }],
        'display-hero': ['clamp(40px, 6.6vw, 80px)', { lineHeight: '1.05', letterSpacing: '-0.015em' }],
      },
      // Sin sombras. Solo queda el anillo de foco.
      boxShadow: {
        DEFAULT: 'none',
        sm: 'none',
        md: 'none',
        lg: 'none',
        xl: 'none',
        '2xl': 'none',
        inner: 'none',
        subtle: 'none',
        card: 'none',
        'card-hover': 'none',
        elevated: 'none',
        ring: 'none',
        ghost: 'none',
        'focus-green': '0 0 0 3px rgba(0,113,227,.32)',
        foco: '0 0 0 3px rgba(0,113,227,.32)',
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

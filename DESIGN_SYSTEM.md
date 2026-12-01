# Omona: sistema de diseño «Contraste fuerte»

> Fuente de verdad del sitio público (omona.tech) desde el 30-nov-2026. Reemplaza al sistema
> «terminal impresa en papel» (lienzo `#fafafa`, Geist, rótulos mono en mayúsculas), que sigue en el
> historial de git. El panel privado (`(dashboard)/`, `(auth)/`, `onboarding/`) no se edita archivo por
> archivo: hereda los tokens a través de los alias de color.

Fondo **100 % blanco** en todo. Tinta negra y gris con contraste fuerte. **Un solo azul** para la acción
y las cifras. Dos bloques de color, negro y azul, que dicen qué hacer y qué medir. Una sola familia de
letra, pesos 400 y 600, y nada que se lea por debajo de 16 px.

## 1. Marca

- El glyph de Omona es el **anillo con ranura radial a 135°** (`<Logo />`, `components/shared/Logo.tsx`,
  `currentColor`). Siempre negro, 1:1, sin borde. No cambia con este sistema.
- Usos del glyph: icono del wordmark (nav y pie), prefijo de comandos en los paneles de código e
  indicador de carga.
- Wordmark: `omona` en la letra del sistema, 17 px / 600, tracking -0.03em, junto al glyph de 20 px.
- No se usa la marca ni el nombre de ninguna otra empresa como inspiración. Sin créditos de estilo.

## 2. Color

| Token (Tailwind) | Hex | Uso |
|---|---|---|
| `paper` / blanco | `#ffffff` | lienzo, nav, tarjetas, campos, pie. Único fondo. |
| `tinta`, `obsidian` | `#111111` | titulares, texto fuerte, borde del ghost y de los campos |
| `hierro`, `charcoal` | `#3a3a3c` | cuerpo |
| `grafito`, `stone`, `graphite`, `slate`, `smoke` | `#6e6e73` | secundario, rótulos, metadatos. Gris más claro permitido para texto (5.0:1). |
| `ash` | `#aeaeb2` | solo puntos, trazos (guiones de viñeta) y deshabilitado. **Nunca texto.** |
| `linea`, `hair` | `#d2d2d7` | línea fina de 1 px |
| hover | `#f5f5f7` | solo al pasar el cursor. **Nunca fondo fijo.** |
| `azul` | `#0053FD` | botón principal, ligas, cifras, foco, bloque azul |
| `azul-fuerte` | `#0041c8` | hover del azul |
| negro | `#000000` | bloque negro, píldora del estado elegido, glyph |

Estado (solo en un punto de 10 px o una etiqueta corta en píldora; nunca fondo de sección):

| Estado | Texto | Fondo de etiqueta |
|---|---|---|
| Bien (✓, *merged*) | `#1a7f37` (`terminal-green`) | `#e7f6ea` |
| Error | `#b3261e` | `#fdecea` |
| Aviso | `#a03c00` | `#fff2dc` |

- Sin gradientes, sin halos, sin sombras (ni anillos de sombra), sin bandas ni cajas grises.
- El verde ya no es acento: solo dice estado. Ningún otro color decorativo.
- Foco: `outline: 3px solid rgba(0,83,253,.32)` con `outline-offset: 2px`. `::selection` con el mismo azul
  translúcido.

## 3. Tipografía

Una sola familia, la del sistema:

```
-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", var(--font-inter),
"Helvetica Neue", Arial, sans-serif
```

Inter (`next/font/google`, `--font-inter`, `display: swap`, latin) es el respaldo para Windows y
Android. **Geist Mono** (`--font-geist-mono`) queda SOLO para código real: bloques `pre`/`code`, paneles
`.cli`, registros DNS, cabeceras HTTP, dominios dentro de campos. Rótulos, cejas, metadatos, botones y
ligas no son mono ni van en mayúsculas.

**Pesos: solo 400 y 600.** Titulares, rótulos, nombres y ligas en 600; cuerpo en 400. En Tailwind
`font-medium` vale 600.

| Paso | Tamaño | Interlínea | Tracking | Clase |
|---|---|---|---|---|
| Rótulo / meta | 16 px | 1.35 | -0.2px | `text-base`, `.eyebrow`, `.mono-label` |
| Cuerpo | 17 px | 1.47 | -0.374px | `text-body` |
| Subtítulo | 21 px | 1.25 | -0.3px | `text-sub`, `.text-subtitulo` |
| Titular chico | 30 px | 1.15 | -0.7px | `text-titular-chico`, `.text-heading` |
| Titular | clamp(40px, 3.4vw, 52px) | 1.06 | -0.03em | `text-titular`, `.text-titular` |
| Titular grande | 56 px | 1.05 | -1.6px | `.text-heading-lg` |
| Display | 64 px | 1 | -1.9px | `.text-display` |

- **Nada que se lea baja de 16 px.** Única excepción: código en mono, mínimo 14 px.
- Rótulos: 16 px / 600 / `#6e6e73`, en tipo oración. Siglas se conservan (SEO, GEO, IA, PR, DMARC, SPF,
  AWS, EE. UU.).
- `text-balance` en titulares; `overflow-wrap: break-word` en texto para que nada desborde a 360 px.

## 4. Forma y espacio

- Radios: bloques **28 px**; tarjetas **20 px**; campos **24 px**; botones y etiquetas en **píldora**
  (9999px); piezas chicas (ítem de nav, código en línea) **12 px**. En Tailwind: `rounded` / `rounded-md`
  12, `rounded-lg` / `rounded-xl` 20, `rounded-2xl` / `rounded-3xl` 28, `rounded-campo` 24,
  `rounded-bloque` 28.
- Sin sombras: todos los `boxShadow` de Tailwind valen `none` salvo el anillo de foco (`shadow-foco`).
- Max-width 1280 px (`Wrap`), padding lateral 24–48 px.
- Separación entre franjas: `--section-gap: clamp(44px, 4vw, 56px)`. Padding de bloque:
  `--card-padding: clamp(24px, 2.4vw, 32px)`.
- Se prefieren **filas separadas por línea fina de 1 px** a tarjetas.

## 5. Componentes (clases en `app/globals.css`)

| Componente | Clase | Regla |
|---|---|---|
| Botón principal | `.btn-fill` | píldora azul `#0053FD`, texto blanco, alto mínimo 44 px, 16 px / 600, padding 0 20px. Hover `#0041c8`. |
| Botón secundario | `.btn-ghost` | píldora blanca, borde 1.5 px `#111111`, texto `#111111`. Hover: borde negro, fondo `#f5f5f7`. Dentro del bloque negro: borde y texto blancos. |
| Estado elegido | `.btn-elegido` / `.pildora-negra` | píldora negra con texto blanco: ítem activo del nav, filtro activo. |
| Bloque negro | `.bloque-negro` (alias `.card-invert`) | `#000`, radio 28, sin borde. Lo que le toca hacer al visitante. Texto blanco, secundario `#c7c7cc`, líneas `rgba(255,255,255,.34)`, botón azul dentro. **Máximo uno por pantalla.** |
| Bloque azul | `.bloque-azul` | `#0053FD`, radio 28, texto blanco (nunca gris encima). Cifras: el dato del héroe, el puntaje de un verificador. |
| Título de sección | `.titulo-seccion` | 21 px / 600 con raya inferior negra de 2 px; su acción a la derecha como liga azul 600 con flecha. |
| Tarjeta | `.ring-card` | blanca, borde 1 px `#d2d2d7`, radio 20, sin sombra. |
| Etiqueta | `.pildora` (+ `-verde`, `-rojo`, `-ambar`, `-azul`, `-negra`) | píldora corta de 16 px. El color solo dice estado. |
| Punto de estado | `.punto` | 10 px, redondo. |
| Liga | `.liga` | azul 600. En prosa: azul subrayada. |
| Campo | `.campo` | alto 48, radio 24, borde 1.5 px `#111111`, texto 17 px (mono permitido para el dominio). |
| Panel de código | `.cli` (+ `.ok`, `.dim`) | blanco, línea fina, radio 20, Geist Mono 14 px. ✓ en verde de estado. |
| Ceja / rótulo | `.eyebrow`, `.eyebrow-muted`, `.mono-label` | 16 px / 600, sin mayúsculas, gris secundario en su variante tenue. |
| Nav | `LandingNav` | 64 px sticky, blanca al 85 % + blur, línea fina abajo. Enlaces 16 px en `#111111`; el activo en píldora negra. Ghost y botón azul a la derecha. |
| Pie | `HomeFooter` | blanco, raya negra de 2 px arriba, texto 16 px. |
| Prosa | `.geo-prose` (dentro de `.md`) | cuerpo 17 px, h2 30 px / 600, h3 21 px / 600, ligas azules subrayadas, tablas 16 px, código mono radio 12. |
| Botón de WhatsApp | `BotonWhatsApp` | conserva su verde (marca/estado), en píldora. |

- **Portada**: héroe en dos columnas (`lg:grid-cols-2`) con la tensión, el dato propio en bloque azul,
  el titular a 600 y un solo botón azul (arriba del pliegue en 390×844). A la derecha, las franjas de
  producto con título 21 px / 600 y «Ver más» como liga azul. Después, el verificador en el bloque negro
  (ancla `#verificador`). «Lo demás» y la tira de logos como filas con línea fina bajo un título con raya
  negra. Con todos los «ver más» cerrados mide ≤ 2,600 px de alto a 1440 px.
- **Verificadores**: el puntaje o resultado principal va en bloque azul; el formulario es un campo de
  dominio de 48 px con botón azul.
- Animaciones de entrada: nunca dejar el HTML del servidor en `opacity: 0` (`initial={false}`). Nunca
  `transition-all`. `<details>` cerrados al llegar.

## 6. Imagen

Escasa y funcional: sin ilustración, sin 3D, sin video decorativo. Única foto: el retrato de Victor
(`public/victor/`) en /about. Logos de terceros solo en la tira «Contribuyo a / Construyo sobre»,
monocromos como siempre (`public/logos/`), cada uno ligado a su evidencia y con el aviso «no implica
patrocinio»; este sistema no les cambia color ni contenido. Diagramas de blog en SVG monocromo
(`public/blog/<slug>/`). Todo `<img>` lleva `width` y `height`.

Imagen al compartir (`lib/og.tsx`): fondo blanco, titular en `#111111`, rótulos en `#6e6e73` sin mono ni
mayúsculas, un solo detalle en azul y el glyph negro.

## 7. Reglas duras

- Fondo blanco en todo. Sin gradientes, sombras, halos ni cajas grises. `#f5f5f7` solo en hover.
- Texto en `#111111` / `#3a3a3c` / `#6e6e73`. `#aeaeb2` nunca es texto.
- Un solo azul `#0053FD`. Sobre el bloque azul solo blanco.
- Un bloque negro por pantalla como máximo: lo que le toca hacer al visitante.
- Una familia de letra, pesos 400 y 600. Mono solo para código real.
- Nada que se lea por debajo de 16 px (código mono ≥ 14 px).
- Contraste mínimo 4.5:1 para texto (3.0:1 desde 24 px).
- Botones y etiquetas en píldora; alto mínimo 44 px en botones.
- Nunca `outline-none` sin reemplazo `focus-visible`. Nunca `transition-all`.
- Nada desborda a lo ancho a 360 px: sin `whitespace-nowrap` en textos largos.
- Sin clientes, logos ni cifras inventadas: los paneles de código y las muestras son EJEMPLOS y lo dicen.

## 8. Dónde vive cada cosa

- Tokens: `app/globals.css` (variables de `:root` + clases del sistema al final del archivo) y
  `tailwind.config.ts` (colores `azul`, `azul-fuerte`, `tinta`, `hierro`, `grafito`, `linea` y los alias
  `paper`, `hair`, `ash`, `smoke`, `graphite`, `slate`, `stone`, `charcoal`, `obsidian`; escala de letra;
  radios; sombras en `none`).
- Fuentes: `app/layout.tsx` (Inter de respaldo + Geist Mono para código).
- Portada: `components/site/Home.tsx` (textos en `lib/portada.ts`). Nav: `components/landing/LandingNav.tsx`.
  Pie: `components/home/HomeFooter.tsx`.
- Blog/notas: `components/site/Blog.tsx` + `lib/notas.ts` + `data/notas/*.md`. Open source:
  `components/site/OpenSource.tsx` + `data/oss/*.json`.
- Verificadores y kits: `components/site/Verificador*.tsx`, `Diagnostico*.tsx`, `Kit*.tsx`.
- Imagen al compartir: `lib/og.tsx`. Manifiesto: `app/manifest.ts`.
- Entidad (Organization/Person JSON-LD): `lib/entidad.ts`.

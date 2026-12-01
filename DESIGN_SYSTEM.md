# Omona: sistema de diseño «Galería»

> Fuente de verdad del sitio público (omona.tech) desde el 30-nov-2026. Reemplaza al sistema
> «Contraste fuerte» (bloques negro y azul, rayas negras de 2 px, todo en 600), que sigue en el
> historial de git. El panel privado (`(dashboard)/`, `(auth)/`, `onboarding/`) no se edita archivo por
> archivo: hereda los tokens a través de los alias de color.

La página es una galería blanca: un titular enorme y tranquilo, mucho aire y el producto en medio.
Secciones blancas se alternan con **bandas de bruma** `#f5f5f7` que llevan **tarjetas blancas de radio
28**, sin sombra ni borde. La letra es compacta y en tinta; el **azul es puntuación**: solo ligas y un
botón en píldora. Nada compite con el titular.

## 1. Marca

- El glyph de Omona es el **anillo con ranura radial a 135°** (`<Logo />`, `components/shared/Logo.tsx`,
  `currentColor`). Siempre en tinta, 1:1, sin borde. No cambia con este sistema.
- Usos del glyph: icono del wordmark (nav y pie), prefijo de comandos en los paneles de código e
  indicador de carga.
- Wordmark: `omona` en la letra del sistema, 19 px / 600, tracking +0.012em, junto al glyph de 20 px.
- No se usa la marca ni el nombre de ninguna otra empresa como inspiración. Sin créditos de estilo.

## 2. Color

| Token (Tailwind) | Hex | Uso |
|---|---|---|
| `paper` / blanco | `#ffffff` | lienzo, héroe, secciones de texto, tarjeta sobre bruma, campos |
| `bruma` | `#f5f5f7` | banda a todo lo ancho, tarjeta sobre blanco, pie, panel de código |
| `escarcha` | `#fafafc` | menú abierto en celular |
| `control` | `#e6e6e8` | filo de la barra, botón deshabilitado, tarjeta-liga al pasar el cursor |
| `linea`, `hair` | `#d6d6d6` | línea fina de 1 px |
| `acero`, `ash` | `#86868b` | contorno de campos y del botón secundario, puntos, trazos. **Nunca texto.** |
| `tinta`, `obsidian`, `charcoal`, `hierro` | `#1d1d1f` | titulares, cuerpo, etiquetas de la barra |
| `grafito`, `stone`, `graphite`, `slate`, `smoke` | `#707070` | secundario, rótulos, metadatos, legales (4.9:1 sobre blanco, 4.5:1 sobre bruma) |
| `azul` | `#0066cc` | ligas en texto y «Ver más» |
| `azul-boton` | `#0071e3` | relleno del botón en píldora (`.btn-fill`) y foco. **Nunca fondo de bloque ni de sección.** |
| `naranja` | `#b64400` | aviso / novedad, como texto llano |

Estado (solo en un punto de 10 px o una etiqueta corta en píldora; nunca fondo de sección):

| Estado | Texto | Fondo de etiqueta |
|---|---|---|
| Bien (✓, *merged*) | `#1a7f37` (`terminal-green`) | `#e7f6ea` |
| Error | `#b3261e` | `#fdecea` |
| Aviso | `#b64400` | `#fff2dc` |

- Sin gradientes, sin halos, sin sombras. Sin bloques negros ni azules.
- **Las cifras van en tinta y 600**, no en azul: el azul solo dice «aquí se hace clic».
- Foco: `outline: 2px solid #0071e3` con `outline-offset: 2px`. `::selection` con el mismo azul al 24 %.

## 3. Tipografía

Una sola familia, la del sistema:

```
-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", var(--font-inter),
"Helvetica Neue", Arial, sans-serif
```

Inter (`next/font/google`, `--font-inter`, `display: swap`, latin) es el respaldo para Windows y
Android. **Geist Mono** (`--font-geist-mono`) queda SOLO para código real: bloques `pre`/`code`, paneles
`.cli`, registros DNS, cabeceras HTTP. El dominio dentro de un campo va en la letra del sistema.

**Pesos: 600 para titulares; 400 para todo lo demás** (cuerpo, ligas, botones, rótulos). El peso se
reserva: si todo va en 600, nada es titular. En Tailwind `font-medium` vale 600.

| Paso | Tamaño | Interlínea | Tracking | Clase |
|---|---|---|---|---|
| Rótulo / meta | 16 px / 400 | 1.35 | -0.2px | `text-base`, `.mono-label`, `.eyebrow-muted` |
| Cuerpo | 17 px / 400 | 1.47 | -0.374px | `text-body` |
| Ceja del héroe, subtítulo | 21 px | 1.19–1.38 | +0.231px | `text-sub`, `.text-subtitulo` |
| Título de tarjeta | 24 px / 600 | 1.17 | +0.216px | `text-[24px]`, `.titulo-seccion` |
| Titular chico | 28 px / 600 | 1.14 | +0.196px | `text-titular-chico`, `.text-heading` |
| Titular de sección | clamp(32px, 3.4vw, 40px) / 600 | 1.1 | 0 | `text-titular`, `.text-titular` |
| Titular de página | clamp(34px, 4.6vw, 48px) / 600 | 1.08 | -0.003em | `.text-heading-lg`, `text-display-sm` |
| Display (héroe) | clamp(40px, 6.6vw, 80px) / 600 | 1.05 | -0.015em | `text-display-hero`, `.text-display` |

- **Nada que se lea baja de 16 px.** Única excepción: código en mono, mínimo 14 px.
- El display nunca va en 700 ni más apretado que -0.015em (‑1.2 px a 80 px).
- Rótulos en tipo oración, sin mayúsculas ni mono. Siglas se conservan (SEO, GEO, IA, PR, DMARC, SPF,
  AWS, EE. UU.).
- `text-balance` en titulares; `overflow-wrap: break-word` en texto para que nada desborde a 360 px.

## 4. Forma y espacio

- Radios: **tarjetas, bloques e imágenes 28 px**; paneles chicos y código **20 px**; campos **24 px**
  (píldora a 48 de alto); botones y etiquetas en **píldora** (9999px); piezas chicas (ítem de nav, código
  en línea) **10–12 px**. Nunca 8 px ni esquinas rectas en una tarjeta.
- Sin sombras: todos los `boxShadow` de Tailwind valen `none` salvo el anillo de foco (`shadow-foco`).
- Max-width 1280 px (`Wrap`), padding lateral 24–48 px.
- Separación entre secciones: `--section-gap: clamp(56px, 6.3vw, 90px)`. Relleno de tarjeta: 28–32 px
  (`--card-padding`). Entre piezas relacionadas: 20 px.
- La separación sale del **cambio de fondo** (blanco ↔ bruma) y del aire; las líneas finas de 1 px se
  usan con medida (listas, tablas), nunca rayas gruesas.

### Superficies

| Nivel | Nombre | Valor | Dónde |
|---|---|---|---|
| 0 | Blanco | `#ffffff` | lienzo, héroe, secciones de texto, tarjeta sobre bruma |
| 1 | Bruma | `#f5f5f7` | banda de sección (`.banda-bruma`), tarjeta sobre blanco (`.ring-card`, `.escenario`, `.bloque-cifra`), pie |
| 2 | Escarcha | `#fafafc` | menú abierto |
| 3 | Control | `#e6e6e8` | deshabilitado, filo de la barra |

Regla de anidado (ya resuelta en `globals.css`): una tarjeta dentro de una superficie de bruma se pinta
blanca; dentro de una tarjeta blanca vuelve a bruma. Nunca bruma sobre bruma ni blanco sobre blanco.

## 5. Componentes (clases en `app/globals.css`)

| Componente | Clase | Regla |
|---|---|---|
| Botón principal | `.btn-fill` | píldora `#0071e3`, texto blanco, alto mínimo 44 px, 17 px / 400. Hover `#0068d6`. Uno por pantalla. |
| Botón secundario | `.btn-ghost` | píldora sin relleno, contorno 1 px `#86868b`, texto en tinta. Hover: contorno en tinta. |
| Botón compacto | `.btn-chico` | 36 px de alto, 16 px: solo en la barra. |
| Botón junto a campo | `.btn-campo` | 48 px de alto, el mismo del campo. |
| Estado elegido | `.btn-elegido` / `.pildora-negra` | píldora en tinta con texto blanco: filtro activo. |
| Banda | `.banda-bruma` | fondo `#f5f5f7` a todo lo ancho. Dentro, tarjetas blancas. |
| Tarjeta blanca | `.tarjeta-blanca` (+ `.tarjeta-escena` con relleno) | blanca, radio 28, sin borde ni sombra. Va sobre una banda de bruma. |
| Tarjeta | `.ring-card` | bruma, radio 28, sin borde ni sombra. Va sobre blanco. Si es liga, se oscurece a `#e6e6e8` al pasar el cursor. |
| Escenario | `.escenario` | tarjeta de bruma con lo que le toca hacer al visitante (cierre de un verificador). Texto en tinta. |
| Cifra | `.bloque-cifra` | tarjeta de bruma con el puntaje o el dato principal; el número en tinta y 600. |
| Título de sección | `.titulo-seccion` | 24 px / 600 sobre una línea fina; su acción a la derecha como liga azul. |
| Etiqueta | `.pildora` (+ `-verde`, `-rojo`, `-ambar`, `-azul`, `-negra`) | píldora corta de 16 px. El color solo dice estado. |
| Punto de estado | `.punto` | 10 px, redondo. |
| Liga | `.liga` | azul `#0066cc` en 400; se subraya al pasar el cursor. En prosa: azul subrayada. |
| «Ver más» | `VerMas` | liga azul de 16 px con el galón al final («Ver más ›»), que gira al abrir. |
| Campo | `.campo` | alto 48, en píldora, contorno 1 px `#86868b`, fondo blanco, texto 17 px. |
| Panel de código | `.cli` (+ `.ok`, `.dim`) | bruma, radio 20, sin borde, Geist Mono 14 px. ✓ en verde de estado. |
| Ceja / rótulo | `.eyebrow`, `.eyebrow-muted`, `.mono-label` | 16 px, sin mayúsculas; la tenue y el rótulo en 400 y gris secundario. |
| Nav | `LandingNav` | 52 px sticky, blanca al 80 % + blur, filo de 1 px `#e6e6e8`. Enlaces 16 px en tinta al 80 %; el activo en tinta plena y 600, sin caja. A la derecha una liga y **una sola** píldora azul compacta. |
| Pie | `HomeFooter` | banda de bruma, tres columnas en sus dos pisos, ligas en gris secundario, texto 16 px. |
| Prosa | `.geo-prose` (dentro de `.md`) | cuerpo 17 px, h2 28 px / 600, h3 21 px / 600, ligas azules subrayadas, tablas 16 px, código sobre bruma. |
| Botón de WhatsApp | `BotonWhatsApp` | conserva su verde (marca/estado), en píldora. |

- **Portada**: (1) tira de logos bajo el menú; (2) héroe centrado sobre blanco: la tensión en 21 px / 600,
  el titular a 80 px / 600 en tres renglones, el dato propio en gris con sus cifras en tinta, **un** botón
  azul y una liga; (3) el verificador justo debajo, centrado y **sin tarjeta que lo encierre** (ancla
  `#verificador`); (4) banda de bruma con el zoom out como titular (primera frase en tinta, el resto en
  gris) y los tres productos en tarjetas blancas: promesa, nombre, línea en 24 px / 600 y «Ver más ›» al
  pie; son `<details name="producto">` y la abierta baja a todo lo ancho; (5) «Para saber más» en filas
  con línea fina; (6) pie en bruma.
- **Verificadores**: el puntaje o resultado principal va en `.bloque-cifra`; el cierre en `.escenario`; el
  formulario es un campo de 48 px con su botón azul del mismo alto.
- Animaciones de entrada: nunca dejar el HTML del servidor en `opacity: 0` (`initial={false}`). Nunca
  `transition-all`. `<details>` cerrados al llegar.
- **Las clases de `globals.css` no están en capa**: le ganan a cualquier utilidad de Tailwind. Para variar
  un tamaño o un alto por ancho de pantalla usa solo utilidades (`sm:text-display-hero`) o una clase propia
  (`.btn-campo`), no `clase-del-sistema + sm:utilidad`.

## 6. Imagen

El producto es lo que se ve: una herramienta que se usa (el verificador), una muestra real de lo que
entrega un agente, una captura de pantalla dentro de una tarjeta de radio 28. Va sobre blanco, sin marco,
o dentro de una tarjeta blanca sobre bruma; nunca con paneles de interfaz encimados. Sin ilustración, sin
3D, sin video decorativo. Única foto: el retrato de Victor (`public/victor/`) en /about. Logos de terceros
solo en la tira «Trabajamos con» y en «Contribuyo a / Construyo sobre», monocromos (`public/logos/`), cada
uno ligado a su evidencia y con el aviso «no implica patrocinio». Diagramas de blog en SVG monocromo
(`public/blog/<slug>/`). Todo `<img>` lleva `width` y `height`.

Imagen al compartir (`lib/og.tsx`): fondo blanco, titular en `#1d1d1f`, rótulos en `#707070` sin mono ni
mayúsculas, un solo detalle en azul `#0066cc` y el glyph en tinta.

## 7. Reglas duras

- Blanco por defecto; bruma `#f5f5f7` solo en bandas a todo lo ancho, tarjetas sobre blanco y pie.
- Sin gradientes, sombras ni halos. Sin bloques negros ni azules. Sin rayas de 2 px.
- Tarjetas de radio 28, sin borde. Nunca 8 o 12 px ni esquinas rectas.
- `#0071e3` solo como relleno del botón en píldora; `#0066cc` solo en ligas. Las cifras, en tinta.
- Un botón azul por pantalla; lo demás son ligas.
- Titulares en 600 (nunca 700); cuerpo, ligas, botones y rótulos en 400. Mono solo para código real.
- Nada que se lea por debajo de 16 px (código mono ≥ 14 px).
- Contraste mínimo 4.5:1 para texto (3.0:1 desde 24 px). `#86868b` nunca es texto.
- Botones y etiquetas en píldora; alto mínimo 44 px en botones (36 px solo en la barra).
- Nunca `outline-none` sin reemplazo `focus-visible`. Nunca `transition-all`.
- Nada desborda a lo ancho a 360 px: sin `whitespace-nowrap` en textos largos.
- Sin clientes, logos ni cifras inventadas: los paneles de código y las muestras son EJEMPLOS y lo dicen.

## 8. Dónde vive cada cosa

- Tokens: `app/globals.css` (variables de `:root` + clases del sistema al final del archivo) y
  `tailwind.config.ts` (colores `azul`, `azul-boton`, `tinta`, `grafito`, `acero`, `linea`, `control`,
  `bruma`, `escarcha`, `naranja` y los alias `paper`, `hair`, `ash`, `smoke`, `graphite`, `slate`, `stone`,
  `charcoal`, `obsidian`; escala de letra; radios; sombras en `none`).
- Fuentes: `app/layout.tsx` (Inter de respaldo + Geist Mono para código).
- Portada: `components/site/Home.tsx` (textos en `lib/portada.ts`). Nav: `components/landing/LandingNav.tsx`.
  Pie: `components/home/HomeFooter.tsx`. «Ver más»: `components/site/VerMas.tsx`.
- Blog/notas: `components/site/Blog.tsx` + `lib/notas.ts` + `data/notas/*.md`. Open source:
  `components/site/OpenSource.tsx` + `data/oss/*.json`.
- Verificadores y kits: `components/site/Verificador*.tsx`, `Diagnostico*.tsx`, `Kit*.tsx`.
- Imagen al compartir: `lib/og.tsx`. Manifiesto: `app/manifest.ts`.
- Entidad (Organization/Person JSON-LD): `lib/entidad.ts`.

# Omona: sistema de diseño «Papel»

> Fuente de verdad del sitio público (omona.tech) desde el 1-dic-2026. Reemplaza al sistema «Galería»
> (lienzo blanco con bandas de bruma, tarjetas de radio 28 y botón azul en píldora), que sigue en el
> historial de git. El panel privado (`(dashboard)/`, `(auth)/`, `onboarding/`) no se edita archivo por
> archivo: hereda los tokens a través de los alias de color, radio y letra.

La página es una hoja de papel impresa con letra de terminal: lienzo casi blanco, tinta casi negra,
líneas finas de 1 px y nada de color decorativo. La jerarquía sale de la letra (tamaño, peso y tracking)
y del valor (papel → blanco → tinta), nunca de sombras ni de tintes. Geist Sans se lee; Geist Mono sella.
El producto se enseña en su forma real: conversaciones en burbujas y paneles de registro.

## 1. Marca

- El glyph de Omona es el **anillo con ranura radial a 135°** (`<Logo />`, `components/shared/Logo.tsx`,
  `currentColor`). Siempre en tinta, 1:1, sin borde ni relleno extra. Es el único adorno de marca.
- Usos del glyph: icono del wordmark (barra y pie) e indicador de carga.
- Wordmark: `omona` en Geist Sans 19 px / 500, tracking −0.03em, junto al glyph de 20 px.
- El sistema se describe solo. Sin créditos de estilo ni nombres de otras marcas como inspiración.

## 2. Color

Cero colorido. La escala es de valores; el único color es el verde de confirmación.

| Token (Tailwind) | Hex | Uso |
|---|---|---|
| `lienzo`, `paper`, `bruma`, `escarcha` | `#fafafa` | lienzo de toda página, barra, superficies hundidas dentro de una tarjeta |
| blanco (`bg-white`) | `#ffffff` | tarjetas, campos, paneles `.cli`, la banda de aviso |
| `linea`, `hair`, `control` | `#ebebeb` | líneas de 1 px, filo de la barra, burbuja del cliente, deshabilitado |
| `ceniza` | `#c9c9c9` | contorno del botón secundario, barra de desplazamiento. **Nunca texto.** |
| `acero`, `ash` | `#8f8f8f` | contorno de campos (3.3:1 sobre blanco). **Nunca texto.** |
| `grafito`, `stone`, `graphite`, `slate`, `smoke` | `#666666` | secundario: rótulos, metadatos, legales (5.7:1 sobre blanco, 5.5:1 sobre el lienzo) |
| `charcoal`, `hierro`, `cuerpo` | `#4d4d4d` | cuerpo de texto, descripciones de tarjeta, enlaces de la barra |
| `tinta`, `obsidian`, `azul`, `azul-boton` | `#171717` | titulares, botón lleno, ligas, marcadores, tarjeta invertida |
| `verde`, `terminal-green` | `#297a3a` | ✓ y confirmaciones. Nada más. |

- **`azul` y `azul-boton` son alias, no azules**: valen tinta para que las ~30 páginas que los usan
  cambien sin editarse. `azul-fuerte` vale `#4d4d4d`.
- Sin gradientes, sin halos, sin sombras de elevación, sin bandas de color.
- Rojo y ámbar existen solo como **estado** en los verificadores (etiqueta `.pildora-rojo` /
  `.pildora-ambar`, texto `#b3261e` / `#9a4a00` sobre su fondo claro). Nunca como fondo de sección.
- El botón flotante de WhatsApp (`BotonWhatsApp`) conserva su verde y su forma de píldora.
- Foco: `outline: 2px solid #171717; outline-offset: 2px` (en blanco dentro de la tarjeta invertida).
- Selección: fondo `#171717`, texto blanco. Cursor de escritura y casillas en tinta.
- Barra de desplazamiento: pulgar `#c9c9c9` de radio 6 sobre el lienzo.

## 3. Tipografía

Dos familias, las dos del paquete `geist` (OFL), self-hosted por `next/font` y **variables** (el 450
existe de verdad):

- **Geist Sans** (`--font-geist-sans`, `GeistSans` de `geist/font/sans`): todo lo que se lee.
- **Geist Mono** (`--font-geist-mono`, `GeistMono` de `geist/font/mono`): todo lo que se sella:
  rótulos, cejas, metadatos, pasos numerados, precios en tarjeta, paneles `.cli`, bloques de código.

| Paso | Tamaño | Peso | Interlínea | Tracking | Clase |
|---|---|---|---|---|---|
| Sello (ceja corta, rótulo, paso) | 13 px mono, MAYÚSCULAS | 400 | 1.4 | +0.07em | `.sello` (+ `.sello-tenue`) |
| Ceja de página interior, rótulo / metadato con frase | 16 px mono | 400 | 1.45 | −0.01em | `.eyebrow` (+ `.eyebrow-muted`), `.mono-label` |
| Panel de registro | 14 px mono | 400 | 1.7 | 0 | `.cli` |
| Cuerpo | 16 px | 400 | 1.6 | 0 | `text-body`, `text-base` |
| Prosa larga (notas) | 17 px | 400 | 1.65 | 0 | `.geo-prose` |
| Subtítulo | 20 px | 400 | 1.4 | −0.01em | `text-sub`, `.text-subtitulo` |
| Título de tarjeta | 20–24 px | 450 | 1.15–1.25 | −0.02 a −0.035em | `text-titular-chico`, `.titulo-seccion` |
| Titular chico | 28 px | 450 | 1.1 | −0.04em | `.text-heading` |
| Titular de sección | clamp(30px, 3.6vw, 40px) | 450 | 1.08 | −0.05em | `text-titular`, `.text-titular` |
| Titular de página | clamp(34px, 4.6vw, 48px) | 450 | 1.05 | −0.05em | `.text-heading-lg`, `text-display-sm` |
| Display | clamp(40px, 6vw, 72px) | 450 | 1.0 | −0.06em | `.text-display`, `text-display-hero` |

- **Titulares en 450, nunca 600 o más.** `globals.css` fuerza 450 en `h1`, `h2` y `h3` dentro de `.md`
  (el marketing). En Tailwind `font-medium` y `font-semibold` valen **500** (énfasis dentro del texto,
  etiquetas de la barra); `font-titular` vale 450.
- **Nada que sea frase baja de 16 px.** Excepciones: el sello (13 px, solo de 1 a 4 palabras) y el panel
  `.cli` (14 px, es registro).
- El sello va en MAYÚSCULAS con tracking abierto y **solo** para sellos cortos («EJEMPLO», «GRATIS»,
  «CON PRECIO», «GUÍAS», «01»). Una frase nunca va en sello: va en `.mono-label` o en cuerpo.
- Cifras de tabla con `tabular-nums` (ya puesto en `.cli`, tablas y `dl` del marketing).
- `text-balance` en titulares; `overflow-wrap: break-word` en texto para que nada desborde a 360 px.

## 4. Forma y espacio

- **Radio 6** en tarjetas, botones, campos, paneles, etiquetas y burbujas; 4 px en piezas chicas
  (código en línea, retrato). `rounded-full` solo para puntos de estado y el botón de WhatsApp.
  Todos los radios de Tailwind (`sm` a `3xl`, `nav`, `campo`, `bloque`) valen 6 (o 4).
- **Profundidad por anillo, no por sombra**: tarjeta = `box-shadow: 0 0 0 1px rgba(0,0,0,.08)`
  (`--anillo`, `shadow-anillo`). Al pasar el cursor sobre una tarjeta que es liga, el anillo se oscurece a
  `rgba(0,0,0,.32)`. Ningún `boxShadow` de Tailwind proyecta sombra.
- Max-width 1280 px (`Wrap`), relleno lateral 24 px (48 px desde `lg`).
- **Entre secciones: `--section-gap: clamp(64px, 10vw, 120px)`** (64 en celular, ~100–120 en escritorio).
  Sin rayas ni cambio de fondo entre secciones: la separación es aire.
- Relleno de tarjeta 16–24 px (`--card-padding`); piezas relacionadas a 8–12 px.
- Alto de botones y campos: 44–48 px.

### Superficies

| Nivel | Nombre | Valor | Dónde |
|---|---|---|---|
| 0 | Papel | `#fafafa` | lienzo de toda página; dentro de una tarjeta, una superficie hundida (muestra, panel anidado) |
| 1 | Tarjeta | `#ffffff` + anillo 1 px | tarjetas, campos, `.cli`, pestañas, la banda de aviso, el cierre de la portada |
| 2 | Invertida | `#171717`, texto blanco | **una sola por pantalla**, como puntuación (en la portada: la escena del héroe) |

Regla de anidado (resuelta en `globals.css`): una tarjeta dentro de otra baja al papel; nunca blanco
sobre blanco con doble anillo. `.banda-bruma` ya no pinta nada (alias transparente).

## 5. Componentes (clases en `app/globals.css`)

| Componente | Clase | Regla |
|---|---|---|
| Botón principal | `.btn-fill` | tinta `#171717`, texto blanco 16 px / 500, radio 6, alto 44. Hover `#383838`. |
| Botón secundario | `.btn-ghost` | blanco, texto en tinta, contorno fino `#c9c9c9` (anillo); al pasar el cursor, contorno en tinta. |
| Botón de la barra | `.btn-chico` | mismo alto mínimo de 44, menos relleno. |
| Botón junto a campo | `.btn-campo` | 48 px de alto, el mismo del campo. |
| Estado elegido | `.btn-elegido` / `.pildora-negra` | tinta llena con texto blanco: filtro activo. |
| Tarjeta | `.ring-card`, `.tarjeta-blanca` (+ `.tarjeta-escena` con relleno) | blanca, radio 6, anillo de 1 px. Si es liga, el anillo se oscurece. |
| Tarjeta invertida | `.tarjeta-negra` | `#171717`, texto blanco, radio 6. Una por pantalla. |
| Escenario | `.escenario` | tarjeta con lo que le toca hacer al visitante (cierre de un verificador). |
| Cifra | `.bloque-cifra` | tarjeta con el puntaje o el dato principal; el número en tinta y 450. |
| Título de sección | `.titulo-seccion` | 24 px / 450 sobre una línea fina; su acción a la derecha como liga. |
| Etiqueta | `.pildora` (+ `-verde`, `-rojo`, `-ambar`, `-negra`) | radio 6, 16 px. El color solo dice estado. `-azul` es alias de `-negra`. |
| Punto de estado | `.punto` | 10 px, redondo. |
| Liga | `.liga` | tinta, subrayado de 1 px al 36 % con separación de 3 px; al pasar el cursor el subrayado se pone en tinta plena. |
| «Ver más» | `VerMas` | liga en tinta de 16 px con el galón al final, que gira al abrir. |
| Campo | `.campo` | alto 48, radio 6, contorno 1 px `#8f8f8f`, fondo blanco; con foco, contorno en tinta y anillo de foco. |
| Panel de registro | `.cli` (+ `.ok`, `.dim`) | blanco, anillo fino, radio 6, Geist Mono 14 px. `›` en tinta para lo que entra; `✓` en verde (`.ok`) para lo que hizo el agente; `.dim` en `#666` para el dato. |
| Burbuja | `Burbuja` (portada) | conversación: lo que escribe el cliente a la izquierda sobre `#ebebeb`; lo que deja el agente a la derecha, blanca con anillo y ✓ verde. |
| Sello | `.sello` (+ `.sello-tenue`) | Geist Mono 13 px, MAYÚSCULAS, +0.07em. De 1 a 4 palabras. |
| Ceja / rótulo | `.eyebrow` (+ `.eyebrow-muted`), `.mono-label` | Geist Mono 16 px en caja normal: cejas de las páginas interiores y metadatos que llevan frase (en ~30 páginas son frases que no se tocan). |
| Nav | `LandingNav` | 64 px, pegada arriba, papel al 85 % con desenfoque y filo de 1 px `#ebebeb`. Enlaces 16 px en `#4d4d4d`; el activo en tinta y 500. A la derecha una liga y **un solo** botón lleno. |
| Pie | `HomeFooter` | sobre el mismo papel, filo arriba; un renglón por grupo de ligas (sello del grupo en mono + ligas seguidas en `#666`), con líneas finas entre renglones. |
| Prosa | `.geo-prose` (dentro de `.md`) | cuerpo 17 px en `#4d4d4d`, h2 28 px / 450, h3 20 px / 450, ligas en tinta subrayadas, tablas 16 px en tarjeta con anillo, código en Geist Mono sobre blanco con anillo. |
| Botón de WhatsApp | `BotonWhatsApp` | conserva su verde, en píldora. |

- Iconos: **lucide-react**, trazo 1.75, en el color del texto. Las flechas de las ligas nuevas son
  `ArrowRight` / `ArrowDown`; la palomita verde es `Check`. Nada de emoji ni iconos decorativos. Los glifos
  `›` y `✓` se quedan solo como marcadores del panel de registro.
- Clases de «pasar el cursor» heredadas: `hover:text-azul` y `group-hover:text-azul` ahora subrayan
  (el azul ya es tinta).
- Animaciones: solo transiciones cortas de color, anillo y la flecha que avanza 4 px; todas con
  `motion-reduce`. Nunca `transition-all`. El HTML del servidor nunca en `opacity: 0`.
- **Las clases de `globals.css` no están en capa**: le ganan a cualquier utilidad de Tailwind. Para variar
  un tamaño por ancho de pantalla usa solo utilidades (`sm:text-[…]`) o una clase propia (`.pestanas`,
  `.btn-campo`), no `clase-del-sistema + sm:utilidad`. Lo mismo vale para `.md h1/h2/h3`, que fijan peso,
  tracking e interlínea de todo titular del marketing.

## 6. La portada (`/`), contada como una historia

El orden de secciones es fijo (lo pidió el dueño): aviso → menú con un botón → tira de logos → héroe con
campo → pestañas «Tu …» → prueba → para quién → método → la idea → todo lo que ya funciona → cierre →
pie. Cada sección enseña un momento de la misma historia, con un solo eje a la izquierda:

1. **Aviso**: banda blanca con filo, lo último que se lanzó.
2. **Tira de logos** (`TiraMarcas`, `data-marcas`): arte oficial a color de cada marca, sin recolorear.
3. **Héroe a dos columnas**: a la izquierda el sello de la tensión, el h1, el dato propio con su fuente,
   el campo del verificador (`#verificador`) y la liga «Cómo funciona»; a la derecha **la escena**: una
   conversación de WhatsApp de noche que contesta el agente, en la única tarjeta invertida, rotulada
   «EJEMPLO». En celular la escena baja después del campo; el campo y el botón quedan arriba del pliegue.
4. **Pestañas «Tu …»** (`.pestanas`): la primera llega abierta; en celular son un acordeón, desde 640 px
   una rejilla pareja de 3 (6 desde 1280) con la abierta debajo a todo lo ancho. Cada muestra va en
   burbujas o en un panel `.cli`, rotulada «EJEMPLO».
5. **Prueba**: tres cifras parejas en una sola tarjeta dividida por líneas finas. Hueco de testimonios
   vacío hasta que haya uno real con permiso.
6. **Para quién**: una tarjeta-liga por giro con su línea, junto al titular (sin media pantalla vacía).
7. **Método**: línea de tiempo 01–05 (sellos en mono, marcadores cuadrados en tinta) que sigue a la misma
   clienta del ejemplo de principio a fin; cada etapa con su liga.
8. **La idea**: la voz del dueño con su retrato en gris (la única foto).
9. **Todo lo que ya funciona**: tarjetas con nombre, precio pegado al nombre (en mono, con «al mes» o
   «una vez») o el sello verde «✓ GRATIS», y una línea de qué hace. Debajo, los dos «Ver más».
10. **Cierre**: tarjeta blanca de énfasis con el mismo campo y botón (`#empieza`).
11. **Pie**: compacto, todas las ligas.

- **Verificadores**: el puntaje en `.bloque-cifra`; el cierre en `.escenario`; el formulario es un campo de
  48 px con su botón lleno del mismo alto.

## 7. Imagen

El producto es lo que se ve: la herramienta que se usa (el verificador), conversaciones y registros con
salida real de los agentes, rotulados «ejemplo». Sin ilustración, sin 3D, sin video decorativo, sin fotos
de banco. Única foto: el retrato de Victor (`public/victor/`), en gris, en /about y en «La idea» de la
portada. Logos de terceros solo en la tira «Trabajamos con» (a color, arte oficial) y en «Contribuyo a /
Construyo sobre», cada uno ligado a su evidencia y con el aviso «no implica patrocinio». Diagramas de blog
en SVG monocromo. Todo `<img>` lleva `width` y `height`.

Imagen al compartir (`lib/og.tsx`): lienzo `#fafafa` con una tarjeta blanca de radio 6 y filo `#ebebeb`;
titular en tinta con peso ligero y tracking cerrado; rótulos en MAYÚSCULAS con tracking abierto en
`#666`; el glyph en tinta. Cero azul.

## 8. Reglas duras

- Lienzo `#fafafa`; tarjetas blancas con anillo de 1 px y radio 6. Nada de radio mayor a 6.
- Cero azul. Botón lleno y ligas en tinta. Único color: verde `#297a3a` para ✓ y confirmaciones.
- Una tarjeta invertida `#171717` por pantalla, como mucho.
- Sin gradientes, sombras de elevación, halos ni bandas de fondo entre secciones.
- Titulares en 450 (nunca 600+), interlínea 1.0–1.1, tracking −0.05 a −0.06em en los grandes.
- Nada que sea frase por debajo de 16 px (sello mono 13 px solo para 1–4 palabras; `.cli` 14 px).
- Contraste mínimo 4.5:1 para texto (3:1 desde 24 px). `#8f8f8f` y `#c9c9c9` nunca son texto.
- Botones y campos de 44–48 px de alto, radio 6. Foco visible en tinta.
- Nunca `outline-none` sin reemplazo `focus-visible`. Nunca `transition-all`. Respeta `prefers-reduced-motion`.
- Nada desborda a lo ancho a 360 px: sin `whitespace-nowrap` en textos largos.
- Sin clientes, logos, testimonios ni cifras inventadas: muestras y conversaciones son EJEMPLOS y lo dicen.

## 9. Dónde vive cada cosa

- Tokens: `app/globals.css` (variables de `:root` + clases del sistema al final del archivo) y
  `tailwind.config.ts` (colores `tinta`, `cuerpo`, `grafito`, `acero`, `ceniza`, `linea`, `lienzo`,
  `verde` y los alias `azul`, `azul-boton`, `bruma`, `escarcha`, `control`, `paper`, `hair`, `ash`,
  `smoke`, `graphite`, `slate`, `stone`, `charcoal`, `obsidian`, `hierro`; escala de letra; pesos;
  radios en 6; sombras en anillo).
- Fuentes: `app/layout.tsx` (`GeistSans` + `GeistMono` del paquete `geist`).
- Portada: `components/site/Home.tsx` (textos en `lib/portada.ts`). Nav: `components/landing/LandingNav.tsx`.
  Pie: `components/home/HomeFooter.tsx`. «Ver más»: `components/site/VerMas.tsx`.
- Blog/notas: `components/site/Blog.tsx` + `lib/notas.ts` + `data/notas/*.md`. Open source:
  `components/site/OpenSource.tsx` + `data/oss/*.json`.
- Verificadores y kits: `components/site/Verificador*.tsx`, `Diagnostico*.tsx`, `Kit*.tsx`.
- Imagen al compartir: `lib/og.tsx`. Manifiesto: `app/manifest.ts`.
- Entidad (Organization/Person JSON-LD): `lib/entidad.ts`.

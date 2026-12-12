# Omona: sistema de diseño «Contraste»

> Fuente de verdad del sitio público (omona.tech) desde el 2-dic-2026. Reemplaza al sistema «Papel»
> (lienzo #fafafa, titulares en 450, cuerpo #4d4d4d, secundario #666, líneas #ebebeb), que sigue en el
> historial de git, igual que el «Galería» de antes. El panel privado (`(dashboard)/`, `(auth)/`,
> `onboarding/`) no se edita archivo por archivo: hereda los tokens a través de los alias de color, radio
> y letra.

Blanco y negro plenos, el estilo de las piezas de Instagram: lienzo blanco, tinta casi negra, titular
pesado y apretado, rótulo en mono, un botón macizo, un grabado antiguo y, como puntuación, bandas a todo
lo ancho en **azul eléctrico `#1414E6`** con letra blanca (desde el 2-dic-2026, pasada 2: «para que no se
vea tan negro y blanco»). La jerarquía sale de la letra (tamaño, peso y tracking) y del valor (blanco ↔
tinta ↔ azul de banda), nunca de grises, sombras ni tintes. Geist Sans se lee; Geist Mono sella. El
producto se enseña en su forma real: conversaciones en burbujas y paneles de registro.

## 1. Marca

- El glyph de Omona es el **anillo con ranura radial a 135°** (`<Logo />`, `components/shared/Logo.tsx`,
  `currentColor`). En tinta sobre blanco, en blanco sobre tinta; 1:1, sin borde ni relleno extra.
- Usos del glyph: icono del wordmark (barra y pie), favicon (blanco sobre tinta) e indicador de carga.
- Wordmark: `omona` en Geist Sans 19 px / 500, tracking −0.03em, junto al glyph de 20 px.
- El sistema se describe solo. Sin créditos de estilo ni nombres de otras marcas como inspiración.

## 2. Color

Dos valores, un secundario para metadatos y UN color de superficie (el azul de las bandas). Fuera de las
bandas, el único color es el de estado.

| Token (Tailwind) | Hex | Uso |
|---|---|---|
| `lienzo`, `paper`, `bruma`, `escarcha`, blanco | `#ffffff` | lienzo de toda página, tarjetas, campos, paneles `.cli`, burbuja del cliente |
| `electrico` / `--azul-electrico` → `--banda` | `#1414E6` | **solo** el fondo de las bandas a todo lo ancho (`.banda`) y la imagen al compartir. Nunca texto sobre blanco, ligas, bordes ni íconos |
| `--banda-texto` | `#ffffff` | texto, ceja, ligas, contornos y foco dentro de la banda (9.2:1 sobre `#1414E6`) |
| `--banda-boton-texto` | `#0F0F78` | texto del botón blanco dentro de la banda |
| `tinta`, `obsidian`, `azul`, `azul-boton` | `#171717` | titulares, botón lleno, ligas, marcadores, la barra de aviso, la tarjeta invertida, burbuja del agente |
| `charcoal`, `hierro`, `cuerpo`, `azul-fuerte` | `#171717` | cuerpo de texto, descripciones de tarjeta, enlaces de la barra |
| `linea`, `hair`, `control` | `#171717` | **toda** línea que se ve: 1 px en tinta (filo de la barra, divisores, contornos) |
| `grafito`, `stone`, `graphite`, `slate`, `smoke` | `#404040` | **solo metadatos**: fecha, fuente, pie legal, el `https://` del campo (10:1 sobre blanco) |
| `ceniza`, `acero`, `ash` | `#c9c9c9` | la barra de desplazamiento. **Nada más: ni texto, ni línea, ni relleno.** |
| `verde`, `terminal-green` | `#297a3a` | ✓ y confirmaciones sobre blanco |
| (estado) | `#b3261e` / `#9a4a00` | rojo y ámbar, solo como estado en los verificadores (`.pildora-rojo` / `-ambar`) |

- **`azul` y `azul-boton` son alias, no azules**: valen tinta para que las ~30 páginas que los usan
  cambien sin editarse. `azul-fuerte` también vale tinta. El azul de verdad se llama `electrico`.
- **Una sola variable**: el color de todas las bandas sale de `--banda` (en `:root` de `globals.css`). Dentro
  de `.banda` no hay ningún color escrito a mano: cambiar el color de todas es cambiar esa línea. La barra
  de aviso (`.banda-aviso`) solo reasigna `--banda` a la tinta.
- **Sin rellenos grises**: ninguna tarjeta, columna, burbuja, pestaña ni panel con fondo gris. Una
  superficie es blanca con contorno negro, tinta con letra blanca (tarjeta invertida) o banda azul.
- Una descripción o explicación va en tinta; `#404040` es solo para lo que es metadato de verdad.
- Sin degradados, sin halos, sin sombras de elevación. Única excepción: las máscaras que apagan los rayos
  del faro sobre blanco. Sobre el azul el faro va plano (puntos, sin rayos ni resplandor).
- El botón flotante de WhatsApp (`BotonWhatsApp`) conserva su verde y su forma de píldora. ✓ y «✓ Gratis»
  en verde: el color de confirmación.
- Foco: `outline: 2px solid #171717; outline-offset: 2px`; en blanco dentro de una banda o de la tarjeta
  invertida.
- Selección: fondo tinta, texto blanco (dentro de la banda: fondo blanco, texto `--banda-boton-texto`).
  Cursor y casillas en tinta (casillas en blanco dentro de la banda; el cursor sigue en tinta porque el
  campo es blanco).
- Barra de desplazamiento: pulgar `#c9c9c9` de radio 6 sobre blanco.
- Contraste mínimo **7:1** en todo texto: tinta sobre blanco y blanco sobre tinta dan ~17:1; blanco sobre
  `#1414E6` 9.2:1; `#0F0F78` sobre blanco ~15:1; `#404040` sobre blanco 10:1.

## 3. Tipografía

Dos familias, las dos del paquete `geist` (OFL), self-hosted por `next/font` y **variables**:

- **Geist Sans** (`--font-geist-sans`, `GeistSans` de `geist/font/sans`): todo lo que se lee.
- **Geist Mono** (`--font-geist-mono`, `GeistMono` de `geist/font/mono`): todo lo que se sella:
  rótulos, cejas, metadatos, pasos numerados, precios, paneles `.cli`, bloques de código.

| Paso | Tamaño | Peso | Interlínea | Tracking | Clase |
|---|---|---|---|---|---|
| Sello (ceja corta, rótulo, paso) | 13 px mono, MAYÚSCULAS | 500 | 1.4 | +0.1em | `.sello` (+ `.sello-tenue`) |
| Ceja de página interior | 16 px mono, MAYÚSCULAS | 500 | 1.45 | +0.1em | `.eyebrow` (+ `.eyebrow-muted`) |
| Rótulo / metadato con frase | 16 px mono | 400 | 1.45 | −0.01em | `.mono-label` |
| Panel de registro | 14 px mono | 400 | 1.7 | 0 | `.cli` |
| Cuerpo | 16 px | 400 | 1.6 | 0 | `text-body`, `text-base` |
| Prosa larga (notas) | 17 px | 400 | 1.65 | 0 | `.geo-prose` |
| Subtítulo / frase bajo un titular | 20 px | 450–500 | 1.4 | −0.01em | `text-sub`, `.text-subtitulo` |
| Botón | 16 px | 600 | 1.2 | −0.01em | `.btn-fill`, `.btn-ghost` |
| Título de tarjeta | 16–24 px | 600 | 1.15–1.25 | −0.02 a −0.035em | `font-semibold`, `text-titular-chico`, `.titulo-seccion` |
| Titular chico | 28 px | 600 | 1.08 | −0.04em | `.text-heading` |
| Titular de sección | clamp(30px, 3.6vw, 40px) | 600 | 1.05 | −0.045em | `text-titular`, `.text-titular` |
| Titular de página | clamp(34px, 4.6vw, 48px) | 600 | 1.04 | −0.05em | `.text-heading-lg`, `text-display-sm` |
| Display | clamp(40px, 6vw, 72px) | 600 | 1.0 | −0.05em | `.text-display`, `text-display-hero` |
| h1 de la portada | clamp(32px, 5.2vw, 76px) | 600 | 1.02 | −0.05em | `Hero` (75 px a 1440, un renglón por frase: tres en escritorio, cuatro en celular) |
| Precio de plan | clamp(40px, 3.4vw, 48px) | 600 | 1.0 | −0.045em | `Planes` (la cifra; «al mes» a 16 px / 500) |

- **Titulares en 600.** `globals.css` fija 600 (`!important`) en `h1`, `h2` y `h3` dentro de `.md` (el
  marketing), con tracking −0.05em en el h1 y −0.045em en los h2. En Tailwind `font-titular` y
  `font-semibold` valen **600**; `font-medium` vale **500** (énfasis, enlaces de la barra).
- **Nada que sea frase baja de 16 px.** Excepciones: el sello (13 px, solo de 1 a 4 palabras), el panel
  `.cli` (14 px, es registro) y el número de nivel de las pestañas (13 px mono / 500, dos cifras).
- Los rótulos (sello, ceja) van **en tinta**, en MAYÚSCULAS y 500. `.sello-tenue` y `.eyebrow-muted`
  (`#404040`) solo para un rótulo que es metadato.
- Cifras de tabla con `tabular-nums` (ya puesto en `.cli`, tablas y `dl` del marketing).
- `text-balance` en titulares; `overflow-wrap: break-word` en texto para que nada desborde a 360 px.

## 4. Forma y espacio

- **Radio 6** en tarjetas, botones, campos, paneles, etiquetas y burbujas; 4 px en piezas chicas
  (código en línea). `rounded-full` solo para puntos de estado y el botón de WhatsApp. Los marcadores
  de la línea de tiempo son cuadrados. Todos los radios de Tailwind (`sm` a `3xl`, `nav`, `campo`,
  `bloque`) valen 6 (o 4).
- **Profundidad por contorno, no por sombra**: tarjeta = `box-shadow: 0 0 0 1px #171717` (`--anillo`,
  `shadow-anillo`). Ningún `boxShadow` de Tailwind proyecta sombra.
- **Regla de hover (una sola en todo el sitio): el contorno engorda de 1 a 2 px** (`--anillo-fuerte`,
  `shadow-anillo-fuerte`). La siguen las tarjetas-liga (`a.ring-card`, `a.tarjeta-blanca`), las pestañas cerradas, el botón secundario y las celdas de logos. No se invierte nada al pasar
  el cursor. Las ligas de texto pasan su subrayado de 1 a 2 px; el botón lleno pasa de tinta a `#000`.
- Si una rejilla de filas internas pesa demasiado con todas las líneas negras, se quitan líneas (aire),
  no se aclaran. Ejemplo: el pie solo lleva línea arriba y abajo de sus grupos.
- Max-width 1280 px (`Wrap`), relleno lateral 24 px (48 px desde `lg`).
- **Entre secciones: `--section-gap`** (72 px en celular y 112 px en escritorio en la portada).
- Relleno de tarjeta 16–24 px (`--card-padding`); piezas relacionadas a 8–12 px.
- Alto de botones y campos: 44–48 px.

### Superficies

| Nivel | Nombre | Valor | Dónde |
|---|---|---|---|
| 0 | Lienzo | `#ffffff` | toda página |
| 1 | Tarjeta | `#ffffff` + contorno negro 1 px | tarjetas, campos, `.cli`, pestañas, burbuja del cliente |
| 2 | Tinta | `#171717`, texto blanco | `.tarjeta-negra` («La idea»), la barra de aviso, la pestaña abierta, la burbuja del agente |
| 2 | Banda | `--banda` (`#1414E6`), texto blanco | `.banda` a todo lo ancho: «Te encuentran.» y el cierre |

- Regla de anidado: **máximo dos niveles de contorno** en cualquier parte (p. ej. panel de la pestaña →
  burbuja). Lo de adentro de un panel con contorno (la muestra «EJEMPLO», el buscador, el resultado, el
  registro `.cli`) se separa con rayas y aire, no con otro contorno redondeado (`.panel-tu .cli` lo quita
  solo). No hay superficie hundida gris. `.banda-bruma` no pinta nada (alias transparente).
- **Banda** (`.banda`; `.banda-tinta` y `.cierre-negro` son alias viejos): sección a TODO lo ancho, fondo
  `var(--banda)`, texto `var(--banda-texto)`. Dentro quedan resueltos `.btn-fill` (blanco con texto
  `--banda-boton-texto`; al pasar el cursor se vacía a contorno blanco), `.btn-ghost` (contorno blanco),
  `.liga`, `.sello`, `.eyebrow`, los contornos interiores (`border-linea/hair/obsidian`), `.campo` (contorno
  blanco), checkbox, label del formulario y foco: todo en blanco pleno. Variantes: `.banda-aviso` (la barra
  delgada de arriba, en tinta: solo reasigna `--banda`) y `.banda-cierre` (botón en TINTA con texto blanco,
  hover `#000`, para que no se confunda con el campo blanco). Si un verificador corre dentro, su resultado
  sale en un panel blanco con los colores de siempre.
- **Ritmo**: blanco → banda → blanco … → banda. Nunca dos bandas seguidas; el cambio es en seco (sin
  degradado). Ninguna otra sección lleva fondo azul. Quedan derogadas «una tarjeta invertida por pantalla» y
  «sin bandas a todo lo ancho».

## 5. Componentes (clases en `app/globals.css`)

| Componente | Clase | Regla |
|---|---|---|
| Botón principal | `.btn-fill` | tinta `#171717`, texto blanco 16 px / 600, radio 6, alto 44. Hover `#000`. Deshabilitado: el mismo, con `cursor: progress` (el texto dice qué pasa). |
| Botón secundario | `.btn-ghost` | blanco, texto en tinta, contorno de 1 px en tinta; al pasar el cursor, 2 px. |
| Botón de la barra | `.btn-chico` | mismo alto mínimo de 44, menos relleno. |
| Botón junto a campo | `.btn-campo` | 48 px de alto, el mismo del campo. |
| Estado elegido | `.btn-elegido` / `.pildora-negra` | tinta llena con texto blanco: filtro activo. |
| Tarjeta | `.ring-card`, `.tarjeta-blanca` (+ `.tarjeta-escena` con relleno) | blanca, radio 6, contorno negro de 1 px. Si es liga, 2 px al pasar el cursor. |
| Tarjeta invertida | `.tarjeta-negra` | `#171717`, texto blanco, radio 6. |
| Banda | `.banda` (+ `.banda-aviso`, `.banda-cierre`; alias `.banda-tinta`, `.cierre-negro`) | ver §4. |
| Escenario | `.escenario` | tarjeta con lo que le toca hacer al visitante (cierre de un verificador). |
| Cifra | `.bloque-cifra` | tarjeta con el puntaje o el dato principal; el número en tinta y 600. |
| Título de sección | `.titulo-seccion` | 24 px / 600 sobre una línea negra; su acción a la derecha como liga. |
| Etiqueta | `.pildora` (+ `-verde`, `-rojo`, `-ambar`, `-negra`) | radio 6, 16 px / 500, contorno negro. El color solo dice estado. `-azul` es alias de `-negra`. |
| Punto de estado | `.punto` | 10 px, redondo, en tinta. |
| Liga | `.liga` | tinta, subrayado de 1 px en el color del texto con separación de 3 px; al pasar el cursor, 2 px. En banda, blanca. Es la única convención de liga, también en el pie. |
| «Ver más» | `VerMas` | liga en tinta de 16 px con el galón al final, que gira al abrir. |
| Campo | `.campo` | alto 48, radio 6, contorno 1 px en tinta, fondo blanco, placeholder `#404040`; con foco, anillo de foco. En banda, contorno blanco. |
| Panel de registro | `.cli` (+ `.ok`, `.dim`) | blanco, contorno negro, radio 6, Geist Mono 14 px (dentro del panel de una pestaña, sin contorno: raya arriba). `›` en tinta para lo que entra; `✓` en verde (`.ok`) para lo que hizo el agente; `.dim` en `#404040` para el número de paso. Los precios van en tinta. |
| Burbuja | `Burbuja` (portada) | lo que escribe el cliente a la izquierda, blanca con contorno negro; lo que deja el agente a la derecha, en tinta con letra blanca y la ✓ en blanco (el verde sobre tinta no se lee). |
| Sello | `.sello` (+ `.sello-tenue`) | Geist Mono 13 px / 500, MAYÚSCULAS, +0.1em, en tinta. De 1 a 4 palabras. |
| Ceja | `.eyebrow` (+ `.eyebrow-muted`) | Geist Mono 16 px / 500, MAYÚSCULAS, +0.1em, en tinta: cejas de las páginas interiores. |
| Rótulo con frase | `.mono-label` | Geist Mono 16 px en caja normal: metadatos que llevan frase. |
| Nav | `LandingNav` | 64 px, pegada arriba, **blanco pleno** (sin desenfoque) con filo inferior de 1 px en tinta. Enlaces 16 px / 500 en tinta; el activo subrayado. A la derecha una liga y **un solo** botón lleno. |
| Pie | `HomeFooter` | blanco, filo superior en tinta (sin filo ni margen de sección bajo una banda: `trasBanda`); un renglón por grupo de ligas (sello del grupo en mono 14 px y en tinta + ligas `.liga` seguidas), separados por aire, con línea negra arriba y abajo. Copyright y aviso legal en tinta. |
| Prosa | `.geo-prose` (dentro de `.md`) | cuerpo 17 px en tinta, h2 28 px / 600, h3 20 px / 600, ligas en tinta subrayadas, tablas 16 px con contorno negro y encabezado en tinta con texto blanco, código en Geist Mono sobre blanco con contorno negro. |
| Botón de WhatsApp | `BotonWhatsApp` | conserva su verde, en píldora. |

- Iconos: **lucide-react**, trazo 2 en la portada (1.75 en lo heredado), en el color del texto. Las
  flechas de las ligas son `ArrowRight` / `ArrowDown`; la palomita es `Check`. Nada de emoji ni iconos
  decorativos. Los glifos `›` y `✓` se quedan solo como marcadores del panel de registro.
- Clases de «pasar el cursor» heredadas: `hover:text-azul` y `group-hover:text-azul` subrayan (el azul
  ya es tinta).
- Animaciones (regla nueva, pedida por Victor el 12-dic-2026: «con el estilo de nous research justo para las
  animaciones»): la manera de moverse de nousresearch.com, con código propio y la librería `motion` o CSS (ninguna
  otra salvo vgpu, y esa solo como adorno con respaldo fijo).
  - Arriba del pliegue nada entra animado: el HTML del servidor se ve completo y quieto desde el primer cuadro.
  - Lo que está abajo del pliegue aparece una vez al llegar: sube 8 px y pasa a opaco en 480 ms con
    `cubic-bezier(0,0,.2,1)`, escalonado de 45 ms entre hermanos (135 ms máx.); solo se marca por JS si al cargar
    queda abajo de la ventana.
  - Un solo ciclo vivo por pantalla y lento (≥ 7 s por turno, como los tres productos del héroe): el avance es una
    raya que se llena de izquierda a derecha; lo que sale se va en 140 ms con `cubic-bezier(.4,0,1,1)` y lo que entra empieza a los 150 ms (nunca dos encimados, sin hueco en blanco). Se pausa con el
    cursor encima, con foco de teclado o con la pestaña oculta. Nada de carruseles nerviosos ni parpadeos.
  - Arte: puede correrse ±14 px al bajar (paralaje) o crecer 3 % muy despacio; nunca el texto.
  - Transiciones de interfaz: color, contorno y la flecha que avanza 4 px, cortas.
  - Todo con `prefers-reduced-motion` queda quieto y completo. Nunca `transition-all`. El HTML del servidor nunca en
    `opacity: 0`; nada que haga saltar el acomodo o tape el texto.
- **Las clases de `globals.css` no están en capa**: le ganan a cualquier utilidad de Tailwind. Para variar
  un tamaño por ancho de pantalla usa solo utilidades (`sm:text-[…]`) o una clase propia (`.pestanas`,
  `.btn-campo`), no `clase-del-sistema + sm:utilidad`. Lo mismo vale para `.md h1/h2/h3`, que fijan peso,
  tracking e interlínea de todo titular del marketing. Para cambiar el peso de una `.liga`, `!font-semibold`.

## 6. La portada (`/`), contada como una historia

El orden de secciones es fijo (lo pidió el dueño): aviso → menú con un botón → tira de logos → héroe con
campo → «Te encuentran.» → «A fondo» + pestañas «Tu …» → planes → prueba → para quién → método → la idea →
todo lo que ya funciona → cierre → pie. Ritmo de valor: **tinta** (aviso, delgada) → blanco (menú, logos)
→ blanco (la hoja del héroe, en negro pleno) → **negro** (el mar del iceberg) → blanco (el caso) → **azul** («Te encuentran.») → blanco (de «A fondo» a «Todo lo que ya funciona», con la tarjeta
invertida en tinta de «La idea» como masa oscura a media página) → **azul** (cierre) → blanco (pie).

1. **Aviso** (`BarraAviso`, `.banda .banda-aviso`): banda delgada en TINTA, texto blanco, la liga
   subrayada en blanco.
2. **Menú** (`LandingNav portada`): blanco pleno, filo negro de borde a borde, tres enlaces y un botón lleno.
3. **Tira de logos** (`TiraMarcas`, `data-marcas`): «Trabajamos con» en sello; arte oficial a color de
   cada marca, sin recolorear.
4. **Héroe** (`Hero` + `CasoFranja`, desde el 7-dic-2026): una HOJA (`.hoja`) en blanco pleno `#FFFFFF`
   con TODO en negro pleno `#000000` (Victor: «negro brillante y fondo blanco brillante»): ceja, h1, cifras,
   texto, ligas y botón. Sin azul, sin gris y sin marco. Una columna centrada: ceja, h1 en la letra de
   cartel de los anuncios (`--font-cartel`, Sofia Sans Extra Condensed a 500, un renglón por frase desde
   1024 px), «En cualquier industria.», el dato, el campo del verificador (`#verificador`, contorno negro
   y botón negro) y la oferta con liga a `#planes`. Lo cierra el ICEBERG (`IcebergHero`, Victor: «algo
   simulando un iceberg y el conocimiento, artístico conceptual»): la punta chica en rayas negras sobre el
   blanco de la hoja y, bajo la línea del agua, el mar en negro pleno A SANGRE con la masa enorme en rayas
   blancas que adelgazan con la profundidad. Una sola familia de rayas, horizontales; el grosor es la luz.
   Desde 768 px lleva a la derecha una sonda con los siete tramos (`TRAMOS[].tu`); en celular va solo el
   dibujo. Es dibujo propio (`~/Recursos-Omona/anuncios/iceberg/web.py`). El caso (`CasoFranja`) es el
   renglón blanco entre el mar negro y la banda azul. A 1440×900 y 1280×800 el campo y su botón quedan
   completos arriba del pliegue. Probado antes y cambiado por Victor el mismo día: hoja gris con tinta y
   marco azules (`c4dbe74`) y el grabado de la máquina diferencial de Babbage (`005b282`, `746051a`).
5. **«Te encuentran.»** (`Encuentran`, `.banda`): banda azul a todo lo ancho: ceja, titular y frase en
   blanco, botón blanco con texto `#0F0F78`, el faro en semitono de puntos blancos (`FaroHero noche`,
   `faro-puntos.webp`), plano, sin rayos ni resplandor; debajo la liga a los empleados digitales.
6. **«A fondo» + pestañas** (`.pestanas`): el buzo (`BuzoSeccion`, `mix-blend-multiply`) junto al
   titular, a 64 px de la fila de pestañas; pestañas cerradas blancas con contorno, la abierta en tinta,
   número de nivel en mono 13 px / 500. En celular son un acordeón; desde 1024 px pestañas (4 + 3; 7 desde
   1280). El panel lleva contorno; adentro, la muestra «EJEMPLO», el buscador, el resultado y el registro
   se separan con rayas y aire (máximo dos niveles de contorno: panel → burbuja).
7. **Planes** (`Planes`, `#planes`): blanco; tres columnas separadas por una raya negra vertical (desde
   1024 px; antes, renglones con raya horizontal): nombre en sello, la cifra a 40–48 px en 600 con «al mes»
   al lado, empleados en 600 y uso. Sin cajas, sin fichas, sin sombras, sin «más popular». Debajo, «Todos
   incluyen…» y la liga «Pide el tuyo por WhatsApp» (liga, no segundo botón).
8. **Prueba**: tres celdas con la misma estructura (cifra en 600, texto, liga) en una sola tarjeta dividida
   por líneas negras. Hueco de testimonios vacío hasta que haya uno real con permiso.
9. **Para quién**: una tarjeta-liga por giro con su línea, junto al titular.
10. **Método**: línea de tiempo 01–05 (números en mono 600, marcadores cuadrados en tinta, línea negra)
    que sigue a la misma clienta del ejemplo de principio a fin; los cinco títulos son ligas iguales y la
    descripción va a 8 px de su título en los cinco.
11. **La idea**: la voz del dueño con su retrato en blanco y negro de contraste alto, en tarjeta INVERTIDA
    en tinta (texto y cita en blanco, retrato con filo blanco). Tinta, no azul: no es banda.
12. **Todo lo que ya funciona**: «✓ GRATIS» (fila de 4), «En los planes» (los agentes de seguimiento y de
    tu ficha, sin precio, con la liga «Incluido en los planes de empleados digitales, desde USD 250 al mes»
    a `#planes`) y «Con precio» (pago único, fila de 3, precio en mono). Cada grupo mide lo que su contenido.
    Debajo, los dos «Ver más».
13. **Cierre** (`.banda .banda-cierre`): banda azul a todo lo ancho, dos columnas parejas (titular en
    blanco | el mismo campo, `#empieza`), campo blanco y botón en TINTA.
14. **Pie**: blanco, compacto, todas las ligas; arranca con su aire, sin raya bajo la banda.

- **Verificadores**: el puntaje en `.bloque-cifra`; el cierre en `.escenario`; el formulario es un campo de
  48 px con su botón lleno del mismo alto.

## 7. Imagen

El producto es lo que se ve: la herramienta que se usa (el verificador), conversaciones y registros con
salida real de los agentes, rotulados «ejemplo». Sin 3D, sin video decorativo, sin fotos de banco.

- **Grabados en dominio público** (ver `apps/dashboard/LOGOS-CREDITOS.md`): el faro (`FaroHero`) y el
  buzo (`BuzoSeccion`). En blanco, con el papel en 255 (`faro-blanco.webp`, `buzo-blanco.webp`) y
  `mix-blend-multiply` (el faro sobre blanco con rayos en tinta); en la banda azul, el faro en semitono de
  puntos blancos con transparencia (`faro-puntos.webp`), sin rayos ni resplandor: el grabado de línea fina
  y los rayos finos vibran sobre azul. Los dos faros miden 907×1220 con la linterna en (449, 161).
- Única foto: el retrato de Victor (`public/victor/`), en blanco y negro de contraste alto
  (`grayscale contrast-125`), en /about y en «La idea» de la portada.
- Logos de terceros solo en la tira «Trabajamos con» (a color, arte oficial) y en «Contribuyo a /
  Construyo sobre», cada uno ligado a su evidencia y con el aviso «no implica patrocinio». Nunca se
  recolorean (ni con filtro al pasar el cursor).
- Diagramas de blog en SVG monocromo. Todo `<img>` lleva `width` y `height`.

Imagen al compartir (`lib/og.tsx`): la imagen entera es una banda azul `#1414E6` (`BANDA`), sin tarjeta;
titular blanco en 600 con tracking cerrado (el h1 de la portada, 64 px, un renglón por frase); ceja en
MAYÚSCULAS con tracking abierto en blanco; abajo, sobre una línea blanca de 1 px, «En cualquier industria.»
y la oferta a 36 px (se leen a ~10 px en la reducción de 330 px). El glyph en blanco. Cero gris. Si cambia el
dibujo o el color de las bandas, cambia `BANDA` y `DIBUJO_IMAGEN` en `lib/portada.ts` para que cambie la URL
(`versionImagen()`). Los iconos (`icon.svg`, `apple-icon.svg`) se quedan en tinta.

## 8. Reglas duras

- Lienzo `#ffffff`. No existe `#fafafa`, `#f5f5f5` ni `#ebebeb` en el sitio público.
- Solo `#ffffff`, `#171717`, `#404040` (metadatos), el azul de banda `#1414E6` (con `#0F0F78` en el texto
  de su botón), el verde/rojo/ámbar de estado y el arte de los logos. Cero gris de relleno. El azul solo
  como fondo de banda: nunca texto sobre blanco, ligas, bordes ni íconos.
- Toda línea que se ve es tinta de 1 px (blanca dentro de una banda o de la tarjeta invertida). Si pesa, se
  quita; no se aclara.
- Una superficie es blanca con contorno negro, tinta con letra blanca o banda azul. Radio 6, nada mayor.
  Máximo dos niveles de contorno.
- Bandas azules a todo lo ancho como puntuación (color en `--banda`, nunca escrito a mano); nunca dos
  seguidas, cambio en seco.
- Sin degradados, sombras de elevación ni halos, salvo las máscaras de los rayos del faro sobre blanco.
- Titulares en 600, interlínea 1.0–1.05, tracking −0.045 a −0.05em en los grandes.
- Rótulos en mono, MAYÚSCULAS, +0.1em, 500, en tinta.
- Nada que sea frase por debajo de 16 px (sello mono 13 px solo para 1–4 palabras; `.cli` 14 px).
- Contraste mínimo 7:1 para todo texto. Dentro de una banda ningún texto baja de `#ffffff`.
- Una sola regla de hover: el contorno engorda a 2 px.
- Botones y campos de 44–48 px de alto, radio 6. Foco visible: tinta sobre blanco, blanco sobre tinta y
  sobre la banda.
- Nunca `outline-none` sin reemplazo `focus-visible`. Nunca `transition-all`. Respeta `prefers-reduced-motion`.
- Nada desborda a lo ancho a 360 px: sin `whitespace-nowrap` en textos largos.
- Sin clientes, logos, testimonios ni cifras inventadas: muestras y conversaciones son EJEMPLOS y lo dicen.

## 9. Dónde vive cada cosa

- Tokens: `app/globals.css` (variables de `:root`, incluidas `--azul-electrico`, `--banda`,
  `--banda-texto` y `--banda-boton-texto`, + clases del sistema al final del archivo, incluida `.banda`) y
  `tailwind.config.ts` (colores `tinta`, `electrico`, `cuerpo`, `grafito`, `acero`, `ceniza`,
  `linea`, `lienzo`, `verde` y los alias `azul`, `azul-boton`, `azul-fuerte`, `bruma`, `escarcha`,
  `control`, `paper`, `hair`, `ash`, `smoke`, `graphite`, `slate`, `stone`, `charcoal`, `obsidian`,
  `hierro`; escala de letra; pesos; radios en 6; sombras en contorno negro).
- Fuentes: `app/layout.tsx` (`GeistSans` + `GeistMono` del paquete `geist`).
- Portada: `components/site/Home.tsx` (textos en `lib/portada.ts`). Nav: `components/landing/LandingNav.tsx`.
  Pie: `components/home/HomeFooter.tsx`. «Ver más»: `components/site/VerMas.tsx`. Grabados:
  `components/site/FaroHero.tsx`, `components/site/BuzoSeccion.tsx` y `public/portada/`.
- Blog/notas: `components/site/Blog.tsx` + `lib/notas.ts` + `data/notas/*.md`. Open source:
  `components/site/OpenSource.tsx` + `data/oss/*.json`.
- Verificadores y kits: `components/site/Verificador*.tsx`, `Diagnostico*.tsx`, `Kit*.tsx`.
- Imagen al compartir: `lib/og.tsx`. Manifiesto: `app/manifest.ts`. Iconos: `app/icon.svg`,
  `app/apple-icon.svg`.
- Entidad (Organization/Person JSON-LD): `lib/entidad.ts`.

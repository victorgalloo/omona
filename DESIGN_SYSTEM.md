# Omona: sistema de diseño «Trama»

> Fuente de verdad del sitio público (omona.tech) desde el 12-dic-2026. Reemplaza al sistema
> «Contraste/Papel» (resumido al final, §10). El panel privado (`(dashboard)/`, `(auth)/`, `onboarding/`) no
> se rediseña archivo por archivo: hereda los tokens a través de los alias de color, radio y letra.

Una sola familia de azul sobre papel gris claro. Paneles planos que se separan por cambio de fondo, radios
mínimos, un marco fino eléctrico alrededor de la ventana, filetes punteados en listas e índices, botones
rectangulares sólidos en MAYÚSCULAS, rótulos chicos en mayúsculas con «//» y numeración «#1, #2…»,
titulares enormes condensados de interletrado apretado y arte en trama de 1 bit a dos tintas. La jerarquía
sale del tamaño de la letra y del cambio de superficie (papel ↔ lavanda ↔ eléctrico ↔ noche), nunca de
grises, sombras ni degradados.

## 1. Marca

- El glyph de Omona es el **anillo con ranura radial a 135°** (`<Logo />`, `components/shared/Logo.tsx`,
  `currentColor`). En eléctrico sobre papel (barra y pie), en blanco sobre eléctrico (favicon).
- Wordmark: `omona` en Geist Sans 19 px / 500, tracking −0.03em, en eléctrico, junto al glyph de 20 px.
- Favicon (`app/icon.svg`, `app/apple-icon.svg`): el mismo aro con ranura en blanco sobre un cuadro
  eléctrico `#1414E6` de radio 3. `app/manifest.ts`: `theme_color #1414E6`, `background_color #F2F2F5`.
- El sistema se describe solo. Sin créditos de estilo ni nombres de otras marcas como inspiración.

## 2. Color

| Token CSS → Tailwind | Hex | Uso |
|---|---|---|
| `--papel` → `lienzo`, `paper` | `#F2F2F5` | fondo de toda página (body), barra, pie |
| `--superficie` → `white` | `#FFFFFF` | campos, tarjetas sobre papel, paneles de resultado |
| `--lavanda-clara` → `bruma`, `escarcha` | `#E6E6FA` | paneles de medio tono: sección alterna (`.panel-lavanda`) |
| `--lavanda` → `lavanda` | `#D6D6F5` | paneles de arte (`.panel-arte`), píldora «aviso», rótulos y bordes sobre noche y sobre eléctrico |
| `--electrico` → `electrico`, `--banda`, `--azul-electrico` | `#1414E6` | el acento: botones, h2 de sección, ligas, rótulos «//», marco, toda línea de 1 px, `.banda` |
| `--noche` → `noche` | `#07074A` | paneles oscuros (`.panel-noche`), barra de aviso, píldora «falla», hover del botón |
| `--tinta` → `tinta`, `obsidian`, `azul`, `azul-boton`, `azul-fuerte`, `charcoal`, `hierro`, `cuerpo`, `black` | `#14146B` | texto de cuerpo y h1 (azul marino; nunca negro puro) |
| `--linea` → `linea`, `hair`, `control`, `border` | `#1414E6` | toda línea de 1 px (contornos y divisores) |
| `--meta` → `grafito`, `stone`, `graphite`, `slate`, `smoke` | `#2E2E9E` | solo metadatos: fecha, fuente, pie legal, el `https://` del campo |
| `--lavanda-meta` → `lavanda-meta`, `ceniza`, `acero`, `ash` | `#B4B4EE` | metadatos sobre noche; la barra de desplazamiento |

Contrastes medidos (WCAG): tinta/papel **14.0** · eléctrico/papel **8.3** · meta/papel **9.4** ·
eléctrico/lavanda **6.5** · tinta/lavanda **11.0** · blanco/noche **18.5** · lavanda/noche **13.0** ·
blanco/eléctrico **9.2** · lavanda/eléctrico **6.5**.

- **Eléctrico sobre noche = 2.0: prohibido.** Sobre noche, rótulos, bordes y ligas en lavanda o blanco; el
  botón es lavanda con texto noche.
- **Sin colores cálidos ni verdes de estado.** `verde`, `terminal.green` y la ✓ son eléctrico; `naranja` es
  tinta. Píldoras de estado de los verificadores (el texto ya dice el estado):
  «falla» (`.pildora-rojo`) = fondo noche + texto blanco · «aviso» (`.pildora-ambar`) = fondo lavanda +
  texto tinta · «bien» (`.pildora-verde`) = contorno eléctrico + texto eléctrico.
- **Única excepción de color**: el botón flotante de WhatsApp (`BotonWhatsApp`) conserva su verde (es de
  WhatsApp) y los logos oficiales de terceros (`public/logos/**`), que nunca se recolorean.
- Sin degradados suaves, sin sombras, sin gris lavado: ningún `#404040`, `#666`, `#c9c9c9`, `gray-*`,
  `neutral-*`, `zinc-*`, `#171717` ni `#000` escrito a mano en componentes públicos.
- Foco: `outline: 2px solid var(--electrico); outline-offset: 2px`; blanco dentro de noche y de eléctrico.
- Selección: fondo eléctrico, texto blanco (dentro de la banda: fondo blanco, texto noche).
- Los nombres viejos (`azul`, `bruma`, `ink`, `bone`, `neon-*`, `electric`, `paper`, `hair`, `verde`…)
  quedan como ALIAS para que las páginas que los usan cambien sin editarse.

## 3. Letra

Tres familias OFL, self-hosted por `next/font` y variables, cargadas en `app/layout.tsx` (en `<html>`):

- **Condensada de cartel** (`--font-cartel`, Sofia Sans Extra Condensed, `lib/fuentes.ts`): **h1 y h2 de
  todo el marketing** (`.md h1, .md h2`), `.text-display*`, `.text-titular`, `.text-heading*`,
  `.titulo-seccion` y `.titular-cartel` (nombres de los protagonistas, titulares de los pasos, cifras).
  Peso **500**, interletrado **−0.01em**, interlínea **0.95–1.0**. Tamaños un paso más grandes que en Geist.
- **Geist Sans**: h3 y todo lo que se lee.
- **Geist Mono**: rótulos, sellos, cifras chicas, precios, numeración «#1», paneles `.cli`.

| Paso | Tamaño | Clase |
|---|---|---|
| h1 de la portada | clamp(56px, 7vw, 104px) | `Heroe` |
| Display | clamp(52px, 7.6vw, 96px) | `.text-display`, `text-display`, `-lg` |
| Titular de página | clamp(44px, 5.8vw, 64px) | `.text-heading-lg`, `text-display-sm` |
| Titular de sección (h2) | clamp(38px, 4.6vw, 56px) | `.text-titular`, `text-titular` |
| Titular chico | 38 px | `.text-heading` |
| Título de sección con raya | 32 px | `.titulo-seccion` |
| Subtítulo | 20 px / 450 | `text-sub`, `.text-subtitulo` |
| Cuerpo | 16 px / 400, 1.6 | `text-body`, `text-base` |
| Prosa larga | 17 px; h2 40 px condensada en eléctrico | `.geo-prose` |
| Sello | 13 px mono, MAYÚSCULAS, +0.1em | `.sello` |
| Ceja | 16 px mono, MAYÚSCULAS, +0.1em | `.eyebrow` |
| Número de paso | 13 px mono, MAYÚSCULAS, +0.1em | `.paso-num` |
| Botón | 16 px Geist Sans 600, MAYÚSCULAS, +0.06em | `.btn-fill`, `.btn-ghost` |

- **h1 en tinta; h2 de sección en eléctrico** (sobre noche y eléctrico, en blanco). `globals.css` fija 500
  con `!important` en `.md h1, .md h2` (el corpus trae otros pesos en línea); h3 sigue en Geist 600.
- **Rótulos** (`.sello`, `.eyebrow`): eléctrico, mayúsculas, tracking 0.1em, con `::before { content: '// ' }`
  (texto alternativo vacío). En lavanda sobre noche y sobre eléctrico. `.sin-barras` quita el «//».
- **Numeración** «#1», «#2»… en Geist Mono (`.paso-num`) donde haya pasos o índices.
- **Nada que sea frase baja de 16 px.** El sello de 13 px solo para 1–4 palabras; `.cli` a 14 px.

## 4. Forma

- **Radios**: todos los de Tailwind (`DEFAULT`, `md`…`3xl`, `nav`, `campo`, `bloque`) valen **3 px**; `sm`
  y las piezas chicas (botones, campos, píldoras, código) **2 px**. `rounded-full` solo para puntos de
  estado y WhatsApp.
- **Contorno** = `box-shadow: 0 0 0 1px var(--linea)` (eléctrico; `--anillo`, `shadow-anillo`). Ningún
  `boxShadow` proyecta sombra.
- **Regla de hover (una sola)**: el contorno engorda de 1 a 2 px (`--anillo-fuerte`). Las ligas pasan su
  subrayado de 1 a 2 px. El botón lleno pasa de eléctrico a noche.
- **Filetes punteados**: los divisores ENTRE renglones de listas, índices, tablas y menús (`divide-y`, los
  `border-t/b` internos de listas, el pie) van en `dotted` eléctrico (`globals.css` lo pone en `.md` sobre
  `ul/ol/dl > li/div` y `divide-*`). Los contornos de paneles, tarjetas y campos siguen sólidos.
- **Marco**: `body::after` fijo, `inset: 0`, borde 3 px eléctrico (2 px bajo 640 px), `pointer-events: none`,
  z 60: encima del contenido, de la barra y del botón de WhatsApp (que vive a 16–24 px de la orilla y no lo
  toca). Con un diálogo abierto (`[role=dialog]`, `[aria-modal]`) el marco se quita.
- Max-width 1280 px (`Wrap`), relleno lateral 24 px (48 desde `lg`). Entre secciones `--section-gap`
  (72 px celular, 112 px escritorio en la portada): del contenido de una sección al de la siguiente hay UNA
  separación. Si las dos comparten fondo, la de abajo la pone entera; si cambia el fondo, cada lado pone la
  mitad (`calc(var(--section-gap)/2)`). Dentro de una sección, 40–56 px entre bloques. Botones y campos de
  44–48 px de alto.
- **Cejas**: `.eyebrow` / `.sello`. Una `.mono-label` que encabeza un bloque (un `figcaption`, o el primer
  `<p>` / `<span class="block">` de su caja) sale igual: MAYÚSCULAS, «// » y eléctrico (regla única en
  `globals.css`; `.sin-barras` la apaga). Los numerales «01–06» de las listas, en eléctrico.

## 5. Superficies

| Superficie | Clase | Valor | Dentro |
|---|---|---|---|
| Papel | (body) | `#F2F2F5` | todo lo que no es panel |
| Tarjeta | `.tarjeta-blanca`, `.ring-card`, `.escenario`, `.bloque-cifra` | blanco + contorno eléctrico 1 px, radio 3 | texto en tinta |
| Lavanda clara | `.panel-lavanda` | `#E6E6FA` | sección alterna (credenciales, «Qué revisamos») |
| Arte | `.panel-arte` | `#D6D6F5` + contorno eléctrico | grabados en trama |
| Eléctrico | `.banda` (+ `.banda-cierre`; alias `.banda-tinta`, `.cierre-negro`) | `#1414E6`, texto blanco | rótulos lavanda, ligas blancas, botón blanco con texto noche, campo blanco con contorno blanco, foco blanco |
| Noche | `.panel-noche`, `.tarjeta-negra`, `.banda-aviso` | `#07074A`, texto blanco | rótulos, bordes y metadatos en lavanda / lavanda-meta, ligas blancas subrayadas, foco blanco, botón lavanda con texto noche |

- **Ritmo**: el cambio entre secciones es en seco, sin raya; **nunca dos bandas oscuras seguidas**
  (eléctrico o noche).
- Si un verificador corre dentro de una banda, su resultado sale en un panel blanco con los colores de
  siempre. Máximo dos niveles de contorno.

## 6. Componentes (clases en `app/globals.css`)

| Componente | Clase | Regla |
|---|---|---|
| Botón principal | `.btn-fill` | eléctrico, texto blanco, MAYÚSCULAS, Geist Sans 600 16 px, +0.06em, radio 2, alto 48. Hover noche. En `.banda`: blanco con texto noche. En `.panel-noche`: lavanda con texto noche. |
| Botón secundario | `.btn-ghost` | transparente, contorno 1 px eléctrico, texto eléctrico en MAYÚSCULAS; hover 2 px. |
| Campo | `.campo` | blanco, contorno 1 px eléctrico, radio 2, alto 48, placeholder en meta. |
| Liga | `.liga` | eléctrico, subrayado 1 px (2 px al pasar el cursor). Blanca en banda y en noche. |
| Píldora | `.pildora` (+ `-verde` bien, `-ambar` aviso, `-rojo` falla, `-negra`) | radio 2, 16 px / 500. |
| Registro | `.cli` | blanco, contorno eléctrico, radio 3, Geist Mono 14 px; `.ok` en eléctrico. |
| Pestañas | `.pestanas` | cerradas blancas con contorno; la abierta en eléctrico con texto blanco. |
| Prosa | `.geo-prose` | h2 condensada 40 px en eléctrico; ligas eléctricas; tablas con encabezado noche y filas punteadas. |
| Nav | `LandingNav` | 64 px, papel, raya inferior eléctrica 1 px, glyph + «omona» en eléctrico. En TODAS las páginas «Seguridad» / «Security» es la primera liga. Portada: Seguridad · Qué hacemos (`#pasos`) · Todo lo que ya funciona (`#todo`) · Notas + «Revisa mi negocio gratis» (`#verificador`). Resto ES: «Revisa tu negocio» → `/#verificador`; EN: «Check your business» → `/en/security#diagnostico`. |
| Pie | `HomeFooter` | papel, raya eléctrica arriba y abajo, renglones con filete punteado, «Seguridad» primero, el lema. |
| Botón de WhatsApp | `BotonWhatsApp` | conserva su verde, en píldora. |

### Carteles

La pieza de la serie de anuncios llevada al sitio: rótulo «// …» o «#n · …», titular enorme en la condensada,
una frase, a lo más un precio publicado y **UN** botón.

- **Protagonistas** (`components/site/Protagonistas.tsx`): dos carteles eléctricos idénticos en estructura y
  alto (rejilla `items-stretch`); rótulos del cartel en BLANCO («#1 · Fundador», «Trayectoria»…: el lavanda
  se lee justo a tamaño de sello), nombre enorme, oficio (el apodo va al inicio del oficio, sin renglón
  propio), filete punteado lavanda y las filas «Trayectoria» y «Especialidad» como índice, pegadas abajo
  (`mt-auto`). Retratos solo con `PROTAGONISTAS_CON_RETRATO = true` y si los dos tienen foto.
- **Pasos** (`components/site/Pasos.tsx`): tres tarjetas con marco eléctrico; estáticas.
- **Cifras** (`Cifras` en `Home.tsx`): en noche; cifra enorme en blanco (solo el número con «%»; lo que va
  antes, «Cerca del», en un renglón chico encima, que existe en las cuatro para que queden a la misma altura),
  frase, fuente como liga lavanda.
- **Cierre**: cartel centrado en la banda eléctrica: rótulo «// Omona» en blanco, el lema a ~18ch por renglón
  con `text-balance` y el botón al centro.

## 7. Arte

- **Trama de 1 bit a dos tintas** (eléctrico sobre lavanda): `public/marca/` (candado) y `public/equipo/`
  (retratos). PNG de 2 colores al **doble** del tamaño en que se pintan; se ponen con `<img>` normal (no
  `next/image`: reescalar la trama da moaré), con `width`/`height` explícitos e `image-rendering: auto`.
  Sin filtros `grayscale`/`contrast`.
- El retrato de Victor en el marketing (credenciales, «La idea», /about) es `/equipo/victor-trama.png`
  (824×1024, pintado a 412×512). El JSON-LD sigue con el JPG.
- Los grabados viejos en negro (`public/portada/*`: iceberg, faro, buzo) solo quedan dentro del plegado
  «Cómo trabajan, paso a paso».
- Logos de terceros: arte oficial a color, nunca recoloreado; solo en la tira «Trabajamos con», en las
  credenciales y en «Contribuyo a / Construyo sobre», con su aviso. Ningún texto de seguridad pegado a la
  tira.
- Imagen al compartir (`lib/og.tsx`): papel con marco eléctrico, «// SEGURIDAD», el h1 en tinta lo más
  grande que cabe (se lee a 330 px), el candado en trama a la derecha (leído con `fs` como data URL) y el
  glyph + «omona» abajo. `versionImagen()` incluye las constantes de la portada; si cambia el dibujo,
  cambia `DIBUJO_IMAGEN` en `lib/portada.ts`.

## 8. Animaciones

Regla pedida por Victor el 12-dic-2026, con código propio y la librería `motion` o CSS (ninguna otra salvo
vgpu, y esa solo como adorno con respaldo fijo):

- Arriba del pliegue nada entra animado: el HTML del servidor se ve completo y quieto desde el primer cuadro.
- Lo que está abajo del pliegue aparece una vez al llegar: sube 8 px y pasa a opaco en 480 ms con
  `cubic-bezier(0,0,.2,1)`, escalonado de 45 ms entre hermanos (135 ms máx.); solo se marca por JS si al
  cargar queda abajo de la ventana.
- Un solo ciclo vivo por pantalla y lento (≥ 7 s por turno): el avance es una raya que se llena de izquierda
  a derecha; lo que sale se va en 140 ms con `cubic-bezier(.4,0,1,1)` y lo que entra empieza a los 150 ms
  (nunca dos encimados, sin hueco en blanco). Se pausa con el cursor encima, con foco de teclado o con la
  pestaña oculta. Nada de carruseles nerviosos ni parpadeos.
- Arte: puede correrse ±14 px al bajar (paralaje) o crecer 3 % muy despacio; nunca el texto.
- Transiciones de interfaz: color, contorno y la flecha que avanza 4 px, cortas.
- Todo con `prefers-reduced-motion` queda quieto y completo. Nunca `transition-all`. El HTML del servidor
  nunca en `opacity: 0`; nada que haga saltar el acomodo o tape el texto.
- **Las clases de `globals.css` no están en capa**: le ganan a cualquier utilidad de Tailwind. Para variar un
  tamaño por ancho de pantalla usa utilidades (`sm:text-[…]`) o una clase propia; lo mismo vale para
  `.md h1/h2/h3`.

## 9. La portada (`/`) y /seguridad

Orden (cada sección con `data-seccion`): aviso (noche, delgada) → menú → **heroe** (papel; único h1; campo
`#verificador` + candado en panel lavanda; todo arriba del pliegue a 1440×900 y el campo arriba del pliegue
a 390×844) → **protagonistas** (papel con dos carteles eléctricos) → **credenciales** (lavanda clara) →
marcas (papel, «Trabajamos con» + aviso) → **pasos** (papel, `#pasos`) → **cifras** (noche) →
**operamos** (papel, `#operamos`: planes `#planes`, «Todo lo que ya funciona» `#todo`, el investigador
`#investigar` y el plegado «Cómo trabajan, paso a paso» con la portada anterior) → **cierre** (eléctrico,
el lema y un botón a `#verificador`) → pie (papel). Textos en `lib/portada.ts` y `lib/perfil.ts`.

/seguridad y /en/security (`components/site/Seguridad.tsx`): la composición del héroe de la portada (texto a
la izquierda: rótulo, h1, sub, estado y el campo `#diagnostico`; a la derecha el candado en panel lavanda,
`ArteCandado`, estirado al alto del texto) y los tres pasos (`Pasos`); debajo, qué revisamos, lo que no hacemos, cómo trabajamos,
responsable, guías, aviso y contacto, en filas con filete punteado y numeración «#».

## 10. Sistema Contraste/Papel (retirado el 12-dic-2026)

Rigió del 2 al 12-dic-2026 («Contraste»; antes «Papel», lienzo #fafafa con titulares en 450): lienzo blanco
`#ffffff`, tinta casi negra `#171717` para titulares, cuerpo, ligas, botones y toda línea de 1 px;
secundario `#404040` solo para metadatos; el azul eléctrico `#1414E6` SOLO como fondo de bandas a todo lo
ancho (`.banda`, con letra blanca y botón blanco con texto `#0F0F78`); verde `#297a3a` para ✓ y
rojo/ámbar de estado en los verificadores. Titulares en Geist Sans 600 con tracking −0.045 a −0.05em, radio
6 en todo, botón lleno en tinta con hover `#000`, retrato en blanco y negro de contraste alto
(`grayscale contrast-125`) y, desde el 7-dic, una «hoja» del héroe en blanco y negro plenos con el iceberg.
Imagen al compartir: una banda azul entera con titular blanco. Todo sigue en el historial de git.

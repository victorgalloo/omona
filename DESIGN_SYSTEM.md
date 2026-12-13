# Omona: sistema de diseño «Trama»

> Fuente de verdad del sitio público (omona.tech) desde el 12-dic-2026. Reemplaza al sistema
> «Contraste/Papel» (resumido al final, §10). El panel privado (`(dashboard)/`, `(auth)/`, `onboarding/`) no
> se rediseña archivo por archivo: hereda los tokens a través de los alias de color, radio y letra.

**Tres tintas «brillantes»: blanco, negro y azul eléctrico** (corrida 6, 12-dic-2026). Victor, 16:50: «jugar
con blanco brillante y negro brillante y ese azul brillante». Bandas enteras a sangre que se alternan con
contraste duro (blanco ↔ negro ↔ eléctrico), paneles planos que se separan por cambio de fondo, radios
mínimos (sin marco de ventana desde la corrida 9), filetes punteados en listas e índices, botones
rectangulares sólidos en MAYÚSCULAS, rótulos chicos en mayúsculas con «//» y numeración «#1, #2…»,
titulares enormes condensados de interletrado apretado y arte en trama de 1 bit a dos tintas. La jerarquía
sale del tamaño de la letra y del cambio de banda, nunca de grises, sombras ni degradados. Cambiaron las
tintas, no el sistema: el papel gris, la tinta azul marino, el azul noche y el lavanda de fondo de la primera
versión del día ya no existen (sus nombres quedan como alias de una de las tres tintas).

## 1. Marca

- El glyph de Omona es el **anillo con ranura radial a 135°** (`<Logo />`, `components/shared/Logo.tsx`,
  `currentColor`). En eléctrico sobre blanco (barra y pie), en blanco sobre eléctrico (favicon).
- Wordmark: `omona` en Geist Sans 19 px / 500, tracking −0.03em, en eléctrico, junto al glyph de 20 px.
- Favicon (`app/icon.svg`, `app/apple-icon.svg`): el mismo aro con ranura en blanco sobre un cuadro
  eléctrico `#1414E6` de radio 3. `app/manifest.ts`: `theme_color #1414E6`, `background_color #FFFFFF`.
- El sistema se describe solo. Sin créditos de estilo ni nombres de otras marcas como inspiración.

## 2. Color

Tres tintas puras. Todo token viejo vale una de ellas:

| Token CSS → Tailwind | Hex | Uso |
|---|---|---|
| `--papel`, `--superficie`, `--lavanda-clara`, `--hoja` → `lienzo`, `paper`, `white`, `bruma`, `escarcha` | `#FFFFFF` | fondo de toda página, bandas blancas, campos, paneles de resultado |
| `--tinta`, `--noche`, `--meta` → `tinta`, `obsidian`, `azul`, `charcoal`, `black`, `noche`, `grafito`, `stone`… | `#000000` | texto de cuerpo y h1 sobre blanco; bandas negras (`.panel-noche`); barra de aviso; metadatos |
| `--electrico` → `electrico`, `--banda`, `--linea`, `linea`, `hair`, `border` | `#1414E6` | bandas eléctricas (`.banda`), botones, h2 de sección sobre blanco, ligas, rótulos «//», toda línea de 1 px sobre blanco (salvo el filete de la barra, en noche) |
| `--lavanda`, `--lavanda-meta` → `lavanda`, `lavanda-meta`, `acero`, `ceniza` | `#FFFFFF` | (alias) rótulos, bordes y metadatos sobre negro y sobre eléctrico: van en blanco |

El lavanda `#D6D6F5` solo sobrevive DENTRO del arte en trama (dos tintas de un grabado o un retrato), nunca
como fondo ni como texto.

Contrastes medidos (WCAG 2.x): negro/blanco **21.0** · eléctrico/blanco **9.2** · blanco/eléctrico **9.2** ·
blanco/negro **21.0**. **No pasan: eléctrico sobre negro y negro sobre eléctrico (2.3).**

- **Sobre negro todo va en blanco**: texto, rótulos, ligas (subrayadas), filetes y el botón (blanco con texto
  negro, o eléctrico lleno con texto blanco: el texto blanco sobre eléctrico da 9.2). El eléctrico sobre negro
  solo como relleno de un botón o de un letrero con letra blanca, nunca como letra ni como raya fina.
- **Sobre eléctrico todo va en blanco**; el botón es blanco con texto negro (en el héroe y el cierre, negro
  con texto blanco, para que no se confunda con el campo blanco).
- **Sobre blanco**: texto negro; acento, h2 de sección, ligas, rótulos y rayas en eléctrico.
- Ritmo de la portada: aviso negro · menú blanco · héroe NEGRO (el David en partículas; Victor y Pepe en su
  franja al pie) · credenciales y logos BLANCO · iceberg BLANCO→NEGRO (cielo y mar) · pasos BLANCO con carteles eléctricos · cifras NEGRO ·
  planes BLANCO · cierre ELÉCTRICO · pie blanco. Nunca dos bandas del mismo color oscuro seguidas sin aire.
- **Sin colores cálidos ni verdes de estado.** `verde`, `terminal.green` y la ✓ son eléctrico; `naranja` es
  negro. Píldoras de estado de los verificadores (el texto ya dice el estado): «falla» (`.pildora-rojo`) =
  negro + texto blanco · «aviso» (`.pildora-ambar`) = blanco con contorno negro · «bien» (`.pildora-verde`) =
  contorno eléctrico + texto eléctrico.
- **Única excepción de color**: el botón flotante de WhatsApp (`BotonWhatsApp`) conserva su verde (es de
  WhatsApp) y los logos oficiales de terceros (`public/logos/**`), que nunca se recolorean (por eso la banda de
  credenciales y la tira de logos van en blanco).
- Sin degradados suaves, sin sombras, sin gris: ningún `#404040`, `#666`, `#c9c9c9`, `gray-*`, `neutral-*`,
  `zinc-*` ni `#171717`. El negro es `#000000` y se escribe con los tokens, no a mano.
- Foco: `outline: 2px solid var(--electrico); outline-offset: 2px`; blanco dentro de negro y de eléctrico.
- Selección: fondo eléctrico, texto blanco (dentro de la banda: fondo blanco, texto negro).
- Las 57 gráficas SVG del blog usan las mismas tres tintas.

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
- **Sin marco de ventana** (corrida 9, Victor: «hay un cuadro azul raro»): el `body::after` eléctrico alrededor de la
  ventana se retiró; no se repone. La barra (`LandingNav`) cierra con un filete de 1 px en NOCHE (no eléctrico): sobre
  la banda negra del encabezado se funde, sobre blanco separa sin color.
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
| Blanco | (body), `.panel-lavanda`, `.hoja` | `#FFFFFF` | todo lo que no es banda; texto negro, acento eléctrico |
| Tarjeta | `.tarjeta-blanca`, `.ring-card`, `.escenario`, `.bloque-cifra` | sin relleno + contorno eléctrico 1 px, radio 3 | texto negro |
| Arte | `.panel-arte` | `#FFFFFF` + contorno eléctrico | grabados en trama |
| Eléctrico | `.banda` (+ `.banda-cierre`; alias `.banda-tinta`, `.cierre-negro`) | `#1414E6`, texto blanco | rótulos y ligas blancas, botón blanco con texto negro, campo blanco con contorno blanco, foco blanco; también los carteles (protagonistas, los tres pasos de la portada) |
| Negro | `.panel-noche`, `.tarjeta-negra`, `.banda-aviso` | `#000000`, texto blanco | rótulos, bordes, metadatos y ligas en blanco, foco blanco, botón blanco con texto negro |

- **Ritmo**: el cambio entre secciones es en seco, sin raya; las bandas blancas, negras y eléctricas se
  alternan a sangre (ver §2).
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

- **Equipo en el encabezado** (`EquipoFranja` en `components/site/Protagonistas.tsx`, corrida 7): franja
  compacta al pie del héroe negro, tras un filete punteado blanco: rótulo «Equipo», h2 y dos fichas iguales
  (retrato 112 px, 88 en celular; rótulo, nombre en la condensada, oficio y las dos filas de índice). Los
  carteles grandes de abajo (`Protagonistas`) siguen en el archivo, ya no se montan en la portada.
- **Protagonistas** (`components/site/Protagonistas.tsx`, hasta la corrida 6): dos carteles eléctricos idénticos en estructura y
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

- **Arte del encabezado de la portada (corrida 7): escultura clásica en partículas, hecha con GATHER**
  (gather.be-of-dao.com, herramienta web gratuita que vuelve una foto nube de partículas con relieve). El David
  de Miguel Ángel (vaciado KAS2232 del Statens Museum for Kunst: dominio público + CC0, sin crédito obligatorio)
  en puntos blancos sobre #000 pleno hasta el borde, para fundirse con la banda negra sin costura:
  `/marca/david-particulas.webp` (2400×1500, desde 1280 px, a sangre detrás del texto y anclado a la derecha) y
  `/marca/david-particulas-movil.webp` (1000×1200: en celular bajo el campo; de 1024 a 1279 en la columna derecha), con `getImageProps` de
  `next/image` en un `<picture>` (dirección de arte, `priority`). La fija es el primer cuadro y el LCP; encima,
  **el David vivo** (corrida 9, `DavidVivo.tsx`): WebGL crudo sin librerías que arranca después de la carga y
  aparece con fundido. Relieve = la misma imagen fija como textura de una malla desplazada por su profundidad
  (Depth Anything V2 Small, `/marca/david-vivo/profundidad.webp`); 65 536 puntos (`gl.POINTS`, de
  `densidad.webp`) para la entrada «gather», el polvo al viento, el hueco del cursor y la suelta al bajar. Lo
  mueven el cursor (giro hasta ±15° con inercia) y el desplazamiento (gira, se aleja y se suelta; se junta al
  volver); en celular, también el dedo (`touch-pan-y`). En reposo, solo respiro y ±3°. Candados: con
  `prefers-reduced-motion`, sin WebGL o si falla queda la fija; pausa fuera de pantalla y con la pestaña oculta;
  DPR ≤ 2; CLS 0. En celular la caja deja 72 px de aire abajo por el botón flotante de WhatsApp.
  Receta (modelo de profundidad, puntos, cámara, postproceso) en el taller de diseño:
  `~/.hermes/omona/diseno/2026-12-12-marca-ciberseguridad/arte/david/ELECCION.md`. Sobre ella va el titular
  blanco; el polvo y la cara quedan a la derecha del texto.
- **Trama de 1 bit a dos tintas** (eléctrico sobre blanco, blanco sobre eléctrico, o eléctrico sobre lavanda solo
  dentro del dibujo): `public/marca/` (candado) y `public/equipo/` (retratos). PNG de 2 colores al **doble** del tamaño en que se pintan; se ponen con `<img>` normal (no
  `next/image`: reescalar la trama da moaré), con `width`/`height` explícitos e `image-rendering: auto`.
  Sin filtros `grayscale`/`contrast`.
- **Retratos de los protagonistas** (corrida 6): `/equipo/victor-retrato.png` y `/equipo/pepe-retrato.png`,
  640×640, eléctrico sobre blanco, pintados a 320 px como máximo y lado a lado con el mismo tamaño. Misma receta
  para los dos (`retrato_par.py` del taller de diseño): fondo quitado con silueta medida, de la coronilla al
  mentón la mitad del cuadro, ojos al 40 % del alto, viñeta oval que disuelve hombros y pecho, punto grueso
  (celda de 11 px a 640), niveles por zonas y la misma oscuridad media de cara y de ropa en los dos. La foto de
  Pepe es una captura (cara de ~54 px): a más de 320 px se rompe; un retrato grande pide el archivo original.
  Interruptor: `PROTAGONISTAS_CON_RETRATO` en `lib/perfil.ts`. Con los retratos encendidos, la ficha de
  credenciales va sin foto (la cara no se repite). El retrato viejo `/equipo/victor-trama.png` (824×1024) sigue
  en «La idea» y /about. El JSON-LD sigue con el JPG.
- **El iceberg** (`IcebergHero`, `/portada/iceberg.webp` y `iceberg-movil.webp`, dibujo propio sin crédito) es
  la segunda pieza de la portada: cielo blanco, mar negro a sangre, y sus siete letreros eléctricos con letra
  blanca, cada uno liga a su empleado digital. El faro y el buzo solo quedan dentro del plegado «Cómo trabajan,
  paso a paso».
- Logos de terceros: arte oficial a color, nunca recoloreado; solo en la tira «Trabajamos con», en las
  credenciales y en «Contribuyo a / Construyo sobre», con su aviso. Ningún texto de seguridad pegado a la
  tira.
- Imagen al compartir de la portada (`lib/og.tsx`): el cartel del héroe a sangre en eléctrico, «// SEGURIDAD»,
  el h1 en blanco lo más grande que cabe (se lee a 330 px), el candado en puntos blancos a la derecha (leído
  con `fs` como data URL) y el glyph + «omona» en blanco abajo. Las demás páginas: blanco con marco eléctrico
  y titular negro. `versionImagen()` incluye las constantes de la portada; si cambia el dibujo,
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

Orden (cada sección con `data-seccion`): aviso (negro, delgada) → menú (blanco) → **heroe** (NEGRO a
sangre; único h1; campo `#verificador`; el David en partículas de arte principal; al pie la franja
**protagonistas** con Victor y Pepe, `EquipoFranja`) → **credenciales** (blanco) → marcas (blanco, «Trabajamos con» + aviso) →
**profundo** (cielo blanco: «Empleados digitales que llegan tan profundo como tú quieras.», la frase puente a la
seguridad y el iceberg; mar negro: «Lo que ya operamos» `#operamos` con los siete empleados digitales y un botón a
`#todo`) → **pasos** (blanco, tres carteles eléctricos, `#pasos`) → **cifras** (negro) → planes `#planes`, «Todo
lo que ya funciona» `#todo`, el investigador `#investigar` y el plegado «Cómo trabajan, paso a paso» (blanco) →
**cierre** (eléctrico, el lema y un botón a `#verificador`) → pie (blanco). Textos en `lib/portada.ts` y
`lib/perfil.ts`.

/seguridad y /en/security (`components/site/Seguridad.tsx`): la composición del héroe de la portada (texto a
la izquierda: rótulo, h1, sub, estado y el campo `#diagnostico`; a la derecha el candado en puntos blancos,
`ArteCandado`) y los tres pasos (`Pasos`, en blanco sobre el eléctrico); debajo, qué revisamos y lo que no hacemos
(negro), cómo trabajamos (blanco), responsable (negro), guías, aviso y contacto (blanco), en filas con filete
punteado y numeración «#».

## 10. Sistema Contraste/Papel (retirado el 12-dic-2026)

Rigió del 2 al 12-dic-2026 («Contraste»; antes «Papel», lienzo #fafafa con titulares en 450): lienzo blanco
`#ffffff`, tinta casi negra `#171717` para titulares, cuerpo, ligas, botones y toda línea de 1 px;
secundario `#404040` solo para metadatos; el azul eléctrico `#1414E6` SOLO como fondo de bandas a todo lo
ancho (`.banda`, con letra blanca y botón blanco con texto `#0F0F78`); verde `#297a3a` para ✓ y
rojo/ámbar de estado en los verificadores. Titulares en Geist Sans 600 con tracking −0.045 a −0.05em, radio
6 en todo, botón lleno en tinta con hover `#000`, retrato en blanco y negro de contraste alto
(`grayscale contrast-125`) y, desde el 7-dic, una «hoja» del héroe en blanco y negro plenos con el iceberg.
Imagen al compartir: una banda azul entera con titular blanco. Todo sigue en el historial de git.

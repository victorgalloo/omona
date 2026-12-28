# Omona: sistema de diseño «Base negra»

> Fuente de verdad del sitio público (omona.tech) desde el 23-dic-2026, por orden de Victor. Reemplaza a «Trama» y a
> los estilos por sección. El panel privado hereda los tokens por alias. Los sistemas anteriores están en el historial.

Negro en toda página, una imagen a sangre que manda en cada sección, y el texto directo encima, a la izquierda. Una sola
letra. Contornos de 1 px. Ningún color de acento.

## 1. Color

| Token | Valor | Uso | Contraste sobre negro |
|---|---|---|---|
| `--negro` | `#000000` | fondo de toda página y sección | — |
| `--estrella` | `#f0f0fa` | texto, íconos, contorno principal | 18.5 |
| `--tenue` | `#b4b4c0` | texto secundario, metadatos | 10.2 |
| `--control` | `#8a8a94` | contorno de campos y botones secundarios | 6.1 |
| `--linea` | `#545457` | filetes y contornos de panel; **nunca texto** | — |
| `--velo` | estrella al 10 % | único relleno: al pasar el cursor o elegir | — |

- El azul `#1414E6` vive solo como luz **dentro** de una imagen (el vidrio de la entrada). Nunca en letra, línea,
  botón ni fondo.
- Los nombres viejos (`paper`, `obsidian`, `electrico`, `banda`…) son alias: como texto valen estrella y como fondo,
  negro (`tailwind.config.ts`, `backgroundColor`). No los uses en código nuevo.
- El estado lo dice el texto (`.pildora`), no un color.

### Tema blanco

La portada alterna bloques negros y blancos (`RITMO` en `app/page.tsx`; `Ritmo.tsx`). `data-tema='blanco'` cambia los mismos
nombres: `--negro` es el fondo (`#ffffff`) y `--estrella`, la tinta (`#0a0a0f`). El fondo es esmalte (`esmalte-*.webp`)
y el cambio de tema es luz: negro, azul, blanco, nunca gris. Ninguno de los dos lleva código: el arco es un degradado (`.arco`). **Ningún
fondo se pinta según el scroll**, sin escenas fijas ni `backdrop-filter` grandes: traban la página en celular (solo lo llevan las piezas chicas de vidrio, ver «Vidrio»). Los lienzos se detienen
mientras la página se mueve. Las fotos usan su versión clara (`CLARA` en `TresGenios.tsx`).

## 2. Letra

D-DIN (Datto, SIL OFL 1.1), solo 400 y 700, en `lib/fuentes.ts`. Son los archivos originales: «D-DIN» es nombre
reservado, así que no se recortan ni se modifican. `OmonaSignos` es una fuente propia aparte con los signos que D-DIN no
trae (→ ← ↓ ↗ ✓ ★ ☐ − ≈ …); va detrás y nunca entra a media palabra.

| Qué | Cómo |
|---|---|
| h1, h2 | MAYÚSCULAS, 700, 0.02em, interlínea 1.06 a 1.25 |
| h3 | 700, 0.02em, sin mayúsculas forzadas: suele ser una frase |
| Menú, rótulos (`.eyebrow`, `.sello`), botones | MAYÚSCULAS, 700, 0.1em, 14 px mínimo |
| Metadatos (`.mono-label`) | MAYÚSCULAS, 400, 0.08em, 14 px, tenue |
| Cuerpo | 16 px mínimo, 0.02em, interlínea 1.6 |

Nada de tracking negativo ni de pesos intermedios.

## 3. Forma

- **Botón** (`.btn-fill`, `.btn-ghost`): contorno de 1 px, fondo transparente, radio 4. Ninguno va relleno.
- **Panel**: contorno de 1 px, sin fondo. Un solo contorno: lo de adentro se separa con aire o con un filete.
- Sin sombras, brillos ni degradados de interfaz, salvo en las piezas de vidrio («Vidrio»). El único degradado es el que pierde una foto en el negro.
- Ancho útil 1392 px con margen `--margen-web`; entre secciones, `--section-gap`.
- Demostraciones de producto (tablas, llamada, mapa): líneas de 1 px sobre negro, sin caja de color.

## 4. Imagen

- A sangre, de orilla a orilla. El texto va encima sin tarjeta. En celular la foto va arriba y el texto debajo.
- Propia o de dominio público, con fuente comprobada en `apps/dashboard/IMAGENES-CREDITOS.md` **antes** de publicar.
- Con sentido para la sección: torre (ventas), México de noche (datos) y red mundial de fibra (recursos de la portada).
- Graduadas a una sola voz: casi monocromas y frías, negro a 0. Los archivos van en `public/portada/base/`.
- Sin cohetes ni planetas de adorno, y sin insinuar el respaldo de nadie.
- Páginas interiores: no llevan foto de cabeza. Llevan el vidrio de la portada detrás del encabezado (ver «Encabezado»).
- Entrada de la portada: vidrio líquido negro (`Entrada`, `vidrioLiquido.ts`), con imagen fija de respaldo.
- Apoyos (`Apoyos`): la segunda pantalla de la entrada, también sobre negro. Las líneas son un solo lienzo que baja desde la entrada y
  se atenúa detrás del anillo de Omona, un tubo del mismo vidrio negro con filos casi blancos (`anilloApoyos.ts` funde las posturas
  del render). Los logos oficiales van debajo, planos y quietos. `--aire` dice cuánto se separan de Ventas; ahí mismo crece la luz.
  Quitar un apoyo es borrar su línea en `APOYOS`.
- Logos de terceros: arte oficial, sin recolorear.

### Encabezado: el mismo en todo el sitio (Fer, 27-dic-2026)

Toda página pública abre con el menú y el vidrio de la portada. Los pone `Encabezado` (`LandingNav` es el mismo, con el nombre que ya usaban
las páginas). Una página nueva nace así:

1. `<div className="md …"><LandingNav lang="en"? /><main>…</main><HomeFooter /></div>`. Nada de barras ni fotos de cabeza propias.
2. Un renglón en `lib/secciones.ts` (español) o `lib/seccionesEn.ts` (inglés): es el único menú y de ahí sale su directorio.
3. Su ruta en `PAGINAS` de `lib/composiciones.ts`, con un dibujo que no lleven sus vecinas del menú ni su versión en el otro idioma. Las
   notas del blog lo reciben solas (`fondoDeNota`). El dibujo cambia de líneas, inicios y finales, nunca de material ni de color, y no se
   usa el de la portada. Uno nuevo se agrega a `COMPOSICIONES` y se revisa con `scripts/fondos.mjs hoja`.

- El vidrio se funde a negro antes de media pantalla: notas, tablas y legales se leen sobre negro. Detrás de cada texto baja su brillo.
  El blog es la excepción (ver «El blog, en blanco»).
- Las líneas van inclinadas, nunca acostadas: ningún tramo por debajo de 45°. Con `inclina` el ángulo no depende de la pantalla.
- Un solo lienzo por página. Baja después del texto, se detiene fuera de pantalla y tiene imagen fija para quien no trae WebGL, JavaScript o
  pidió menos movimiento.
- La barra es fija y flota: ocupa 68 px. Lo que se pega arriba (`sticky`) va a 76 px o más; las anclas ya se detienen debajo.
- El panel con contraseña tiene su propia barra y no lleva nada de esto.

### Vidrio (Fer, 28-dic-2026)

- **El vidrio de la interfaz es uno:** `Vidrio.module.css`. `tonos` va en la pieza (tinta, tono y luces según `data-tema`) y `vidrio` es la
  placa vacía que va debajo de la letra. Lo usan el menú, los botones flotantes y el paginador. No se copian sus reglas: se componen.
- **Botones flotantes** (`Flotante.tsx`): píldora de 48 px abajo a la derecha. WhatsApp al pie y «Volver arriba» encima, a 12 px. Uno nuevo
  lleva `data-flotante`, para esconderse con el menú abierto. «Volver arriba» sale a las cinco pantallas; en la lista del blog, que no llega
  a cinco, al pasar la tercera nota (`tras`).
- **Paginador** (`Paginador.tsx`, `lib/paginas.ts`): cinco notas por página; las dos primeras, las dos últimas, la actual y, en compu, sus
  vecinas. Los números de las orillas no cambian de lugar. Son ligas: sirve sin JavaScript. Siempre va sobre blanco, así que compone además `claro`.

### El blog, en blanco (Victor, 28-dic-2026)

En `/blog`, `/blog/pagina/N` y `/blog/<nota>` el blanco es el principal y el negro queda para el pie. Las demás páginas siguen en negro.

- **Cómo se pide:** `data-tema="blanco"` en la raíz `.md`, `<LandingNav claro />`, `<HomeFooter luz />` y `viewport = BLANCO`. Los colores son los del
  tema blanco que ya existía; no hay otra paleta.
- **Líneas:** el mismo dibujo y el mismo shader con `claro`: el vidrio ya no suma luz, tiñe el blanco. Filo azul Omona, sombra azul y una banda de
  blanco pleno; nada gris. Detrás de la letra se aclara solo (`TOPE_CLARO`). Van
  **muy sutiles** (Victor: «que sea mucho más sutil»): primero se lee la letra y las líneas se descubren después. Tope: 1.25:1 contra el blanco en
  cualquier punto y 1.08:1 detrás de letra. Se gradúan con `LINEA`, `CUERPO`, `CHARCO`, `DETRAS` y `PISO` en `vidrioLiquido.ts`; la mancha de las
  placas, con `VIVA` y `PISO` en `esmerilado.ts`. Si se suben unas, se miden otra vez.
  Sus imágenes fijas son `claro-N` (`scripts/fondos.mjs claras`).
- **Fondo de la lista** (`hasta="lema"`): `FondoLargo` pinta una vez, por tramos, un dibujo que baja por toda la página hasta el lema y queda quieto. Medido
  al bajar: ni un lienzo vivo en el encabezado ni un `backdrop-filter` en el paginador; los dos trababan la página.
- **Placa de nota** (`placa` en `Lista.module.css`): vidrio esmerilado. La línea se ve nítida afuera y hecha mancha adentro (`esmerilado.ts` le da su
  pedazo ya desenfocado, igual que al paginador, así que el navegador no desenfoca al bajar). La separan del fondo un filo azul de 1 px que no es parejo, un grueso blanco por
  dentro y una sombra azul muy leve. Radio 20. Orden: fecha, título grande en 400 y sin mayúsculas, descripción, etiquetas. Toda la placa es la liga.
  Entre placas, 40 px en compu y 28 en celular.
- **Lo que flota no tapa letra:** en celular la placa reserva su orilla derecha y las etiquetas van a la izquierda; en compu la columna termina antes.
- **El pie:** el lema va con letra negra sobre blanco completo. Debajo, el arco de luz de la portada (blanco, azul, negro) y las ligas sobre negro.
- **Arriba de la barra** no asoma texto cortado: `.orilla` lo deshace en blanco, y en el pie, en negro.
- **Diagramas:** los SVG de las notas son negros con letra estrella y aquí se voltean con un filtro. Uno con color propio no debe usarlo. Los QR no se voltean.

## 5. Movimiento

Lo que está bajo el pliegue aparece una vez. Ningún fondo se dibuja según el scroll ni se queda
fijo: la página sube y ya. El vidrio y el anillo se mueven con el tiempo y se detienen fuera de pantalla o mientras la página se mueve. Con `prefers-reduced-motion` todo
queda quieto y completo.

## 6. Antes de publicar

Contraste AA medido contra el píxel real de la foto, a 1440 y 390; sin desborde horizontal; letra solo D-DIN; nada
menor a 14 px; ningún azul en la interfaz.

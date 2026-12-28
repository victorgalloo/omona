# Omona: sistema de diseño «Blanco principal, negro secundario»

> Fuente de verdad del sitio público (omona.tech). Desde el 28-dic-2026, por orden de Victor, el blanco es el fondo principal y el negro,
> el secundario. Es la «Base negra» del 23-dic traducida: mismos tamaños, letra, pesos, espacios, líneas, menú y botones; solo cambió el
> color. El panel privado se quedó en negro. Los sistemas anteriores están en el historial.

Blanco en toda página, una imagen o un vidrio a sangre que manda en cada sección, y el texto directo encima, a la izquierda. Una sola
letra. Contornos de 1 px. Ningún color de acento.

## 1. Color

Los nombres dicen el papel que cumplen, no el color: `--negro` es el fondo y `--estrella`, la tinta. El tema cambia los valores.

| Token | Blanco (`:root`) | Negro (`data-tema="negro"`) | Uso | Contraste, blanco / negro |
|---|---|---|---|---|
| `--negro` | `#ffffff` | `#000000` | fondo de toda página y sección | — |
| `--estrella` | `#0a0a0f` | `#f0f0fa` | texto, íconos, contorno principal | 19.7 / 18.5 |
| `--tenue` | `#3e4251` | `#b4b4c0` | texto secundario, metadatos | 9.9 / 10.2 |
| `--control` | `#636b80` | `#8a8a94` | contorno de campos y botones secundarios | 5.4 / 6.1 |
| `--linea` | `#aeb7cc` | `#545457` | filetes y contornos de panel; **nunca texto** | — |
| `--velo` | tinta al 6 % | estrella al 10 % | único relleno: al pasar el cursor o elegir | — |
| `--elegido` | `#e6ebf8` | `#23232c` | el renglón elegido de una lista que tapa lo de atrás | — |

- El azul `#1414E6` vive solo como luz **dentro** de una imagen (el vidrio de la entrada). Nunca en letra, línea,
  botón ni fondo.
- Los nombres viejos (`paper`, `obsidian`, `electrico`, `banda`…) son alias: como texto valen la tinta del tema y como
  fondo, su fondo; también `text-white` y `bg-black` (`tailwind.config.ts`, `backgroundColor`). No los uses en código nuevo.
- El estado lo dice el texto (`.pildora`), no un color.

### Cuándo va cada uno

- **Blanco, siempre que no se diga otra cosa.** Una página nueva no pide nada: `:root` ya es blanco y `Encabezado`, `Menu`, `HomeFooter` y WhatsApp también.
- **Negro, como bloque:** el pie de todas las páginas, las imágenes que son de noche (la Tierra, el globo, un mapa con luces) y uno o dos
  acentos en una página larga. Se pide con `data-tema="negro"` en el bloque, de orilla a orilla, y todo lo de adentro (botones, campos, alias)
  toma su tinta. El menú y los botones flotantes cambian solos al pasar por ahí (`claros.ts`).
- **Una imagen de noche no se aclara ni se invierte:** o tiene su versión de día (`CLARA` en `TresGenios.tsx`) o va en un bloque negro.
- **El paso de uno a otro es luz:** blanco, azul, negro; nunca gris. Es un degradado (`.arco`), sin código. **Ningún fondo se pinta según el
  scroll**, sin escenas fijas ni `backdrop-filter` grandes: traban la página en celular (solo lo llevan las piezas chicas de vidrio, ver
  «Vidrio»). Los lienzos se detienen mientras la página se mueve.
- **Nada de color fijo en el código:** ni `#000`, ni `#f0f0fa`, ni `mix-blend-mode` para borrar un fondo. En un lienzo se lee la variable.
- **Panel privado:** negro completo. `Privado` (`lib/privado.tsx`) pone `data-pagina="negro"`, que tiñe también la ventana y los avisos.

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
- Demostraciones de producto (tablas, llamada, mapa): líneas de 1 px sobre el fondo de la página, sin caja de color.
- Mapa por municipio: cinco azules, y sobre blanco lo que más tiene es lo más oscuro.

## 4. Imagen

- A sangre, de orilla a orilla. El texto va encima sin tarjeta. En celular la foto va arriba y el texto debajo.
- Propia o de dominio público, con fuente comprobada en `apps/dashboard/IMAGENES-CREDITOS.md` **antes** de publicar.
- Con sentido para la sección: torre (ventas), México de noche (datos) y red mundial de fibra (recursos de la portada).
- Graduadas a una sola voz: casi monocromas y frías, negro a 0. Los archivos van en `public/portada/base/`.
- Sin cohetes ni planetas de adorno, y sin insinuar el respaldo de nadie.
- Páginas interiores: no llevan foto de cabeza. Llevan el vidrio de la portada detrás del encabezado (ver «Encabezado»).
- Entrada de la portada: vidrio líquido sobre blanco (`Entrada`, `vidrioLiquido.ts`), con imagen fija de respaldo. En la portada el único bloque
  negro es el reporte, donde la hoja blanca se luce (`RITMO` en `app/page.tsx`); en `/servicios`, Marketing y lo que sigue.
- **Detrás de letra, blanco limpio** (Victor, 28-dic-2026): las líneas y las cintas viven donde no hay texto y apenas se perciben (tope 1.25:1). En la
  portada, el esmalte va solo con la foto de cada sección y se pierde hacia el texto (`picture.foto` en `Portada.module.css`).
- Buscador (`/datos`): abre con la Tierra de noche en un bloque negro, con el título y el campo; los resultados van sobre blanco
  (`Explorar.module.css`). Globo en vivo: bloque negro con sus capas; lo que se lee, sobre blanco.
- Apoyos (`Apoyos`): la segunda pantalla de la entrada, sobre el mismo blanco. Las líneas son un solo lienzo que baja desde la entrada y
  se atenúa detrás del anillo de Omona, un tubo del mismo vidrio con filos azul Omona (`anilloApoyos.ts` funde las posturas
  del render y las tiñe). Los logos oficiales van debajo, planos y quietos. `--aire` dice cuánto se separan de Ventas.
  Quitar un apoyo es borrar su línea en `APOYOS`.
- Logos de terceros: arte oficial, sin recolorear, en la versión que su dueño publica para fondo claro (`LOGOS-CREDITOS.md`).

### Encabezado: el mismo en todo el sitio (Fer, 27-dic-2026)

Toda página pública abre con el menú y el vidrio de la portada. Los pone `Encabezado` (`LandingNav` es el mismo, con el nombre que ya usaban
las páginas). Una página nueva nace así:

1. `<div className="md …"><LandingNav lang="en"? /><main>…</main><HomeFooter /></div>`. Nada de barras ni fotos de cabeza propias.
2. Un renglón en `lib/secciones.ts` (español) o `lib/seccionesEn.ts` (inglés): es el único menú y de ahí sale su directorio.
3. Su ruta en `PAGINAS` de `lib/composiciones.ts`, con un dibujo que no lleven sus vecinas del menú ni su versión en el otro idioma. Las
   notas del blog lo reciben solas (`fondoDeNota`). El dibujo cambia de líneas, inicios y finales, nunca de material ni de color, y no se
   usa el de la portada. Uno nuevo se agrega a `COMPOSICIONES` y se revisa con `scripts/fondos.mjs hoja`.

- El vidrio se funde con el blanco antes de media pantalla: notas, tablas y legales se leen sobre blanco limpio. Detrás de cada texto se aclara
  solo (`TOPE_CLARO`).
- Las líneas van muy sutiles: primero se lee la letra (ver «Líneas» en «El blog»).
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

### El blog (Victor, 28-dic-2026)

Fue el primero en blanco; de aquí salieron el vidrio claro y el pie de todo el sitio.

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

Contraste AA medido contra el píxel real que hay detrás, a 1440 y 390: con letra oscura, contra lo más oscuro. Ningún logo ni dibujo invisible; sin desborde horizontal; letra solo D-DIN; nada
menor a 14 px; ningún azul en la interfaz.

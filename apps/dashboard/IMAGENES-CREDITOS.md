# Créditos de las imágenes de la portada (`public/portada/base/` y `public/portada/escala/`)

Graduadas y recortadas por Omona. Ninguna insinúa respaldo de sus autores ni de NASA. Revisado el 29-dic-2026.
`torre-dia*` y `mexico-dia*` tienen encima una luz que sigue su dibujo (`Luces.tsx`): si una de esas fotos cambia, se vuelven a medir sus recorridos en `trazosLuz.ts`.

| Archivo | Original | Autor | Licencia |
|---|---|---|---|
| `torre*` | [Twisting building facade](https://commons.wikimedia.org/wiki/File:Twisting_building_facade_(Unsplash).jpg) | Pavel Fertikh | CC0 1.0 |
| `fibra*` | Render propio sobre [Black Marble 2016](https://science.nasa.gov/earth/earth-observatory/night-lights-maps/) | Omona; luces nocturnas de NASA Earth Observatory | Propia sobre dominio público. Los arcos son ilustración, no cables reales. `RedViva.tsx` pone la luz encima con este mismo encuadre: si la imagen cambia, cambian los dos |
| `mexico*` | [iss073e0088816](https://images.nasa.gov/details/iss073e0088816), Ciudad de México y alrededores, 16-may-2025, girada 90° | NASA (JSC) | Sin derechos de autor en EE. UU. ([guía de uso](https://www.nasa.gov/nasa-brand-center/images-and-media/)) |
| `vidrio-*`, `claro-vidrio-*`, `og.jpg` | Cuadro fijo del shader propio (`vidrioLiquido.ts`) | Omona | Propia |
| `../anillo-negro/quieto.webp`, `../anillo-negro/compu/*`, `../anillo-negro/cel/*` | Render propio en Blender (Cycles): el anillo del logo en vidrio negro con filos casi blancos, 7 posturas con su silueta abajo; `quieto.webp` es la imagen de respaldo y la 36, el anillo en su sitio | Omona | Propia |
| `../anillo-negro/quieto-claro.webp` | El mismo anillo sobre blanco: la 36 teñida con la fórmula de `anilloApoyos.ts` (`uClaro`) | Omona | Propia |
| `torre-dia.webp` | [Turning Torso, Malmö](https://commons.wikimedia.org/wiki/File:Turning_Torso.jpg), 22-jun-2008, recortada y pasada a tinta azul | Felivet | Dominio público, cedida por su autor |
| `torre-dia-alto.webp` | [Turning Torso 2013](https://commons.wikimedia.org/wiki/File:Turning_Torso_2013.JPG), 28-sep-2013, recortada y pasada a tinta azul | Kurt Stabl | Dominio público, cedida por su autor |
| `mexico-dia*` | La misma foto de `mexico*`, pasada a globo blanco con las ciudades en trama de puntos | NASA (JSC); arreglo de Omona | Como `mexico*` |
| `fibra-dia*` | El mismo render de `fibra*`, pasado a globo blanco | Omona; NASA Earth Observatory | Como `fibra*` |
| `esmalte-*` | Cuadro fijo de un shader propio (`esmalteBlanco.ts`, última versión con código en el commit 40ef930) | Omona | Propia |
| `src/lib/envivo/mundo.json` | Mares, lagos, fronteras y nombres de países de [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/), simplificados con `scripts/mundo-ligero.py` | Natural Earth | Dominio público |
| `../escala/normas*.webp` | La lista de normas de `/soc-2-iso-27001` (`Ciberseguridad.tsx`), capturada tal cual sobre papel blanco; `-alto` es la de celular. Si ese texto cambia, se vuelve a capturar | Omona | Propia |
| `../escala/proveedores.webp` | Recorte de la gráfica publicada en la nota `quien-le-vende-al-gobierno-mexico` (`public/blog/…/proveedores-por-entidad.webp`) | Omona | Propia; sus datos y fuentes están en la nota |
| `../escala/mapa.webp` | El mapa de `/datos/mapa`, capturado sin fondo | Omona | Propia; la fuente de los datos está en esa página |
| `../escala/marketing.webp` | Tres piezas de Ñilo, la marca de ejemplo de `/servicios#marketing` (`BloqueMarketing.tsx`), dibujadas en código | Omona | Propia |

`public/showroom/tablero.jpg` (carrusel) es captura del tablero propio, con los nombres difuminados.

## Grabado de la cerradura (`public/portada/candado-blanco.webp` y `public/marca/candado-*.png`)

Cerradura Bramah con su llave, lámina de 1814 grabada por Wilson Lowry para la enciclopedia de Rees, Library of Congress [LCCN 2006691762](https://lccn.loc.gov/2006691762), dominio público. Omona la limpió y la pasó a tinta. No se usa en la portada: es del sistema de diseño anterior.

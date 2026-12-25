# Omona: sistema de diseño «Base negra»

> Fuente de verdad del sitio público (omona.tech) desde el 23-dic-2026, por orden de Victor. Reemplaza a «Trama» y a
> los estilos por sección. El panel privado hereda los tokens por alias. Los sistemas anteriores están en el historial.

Negro en toda página, una foto a sangre que manda en cada sección, y el texto directo encima, a la izquierda. Una sola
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
fondo se pinta según el scroll**, sin escenas fijas ni `backdrop-filter`: traban la página en celular. Los lienzos se detienen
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
- Sin sombras, brillos ni degradados de interfaz. El único degradado es el que pierde una foto en el negro.
- Ancho útil 1392 px con margen `--margen-web`; entre secciones, `--section-gap`.
- Demostraciones de producto (tablas, llamada, mapa): líneas de 1 px sobre negro, sin caja de color.

## 4. Imagen

- A sangre, de orilla a orilla. El texto va encima sin tarjeta. En celular la foto va arriba y el texto debajo.
- Propia o de dominio público, con fuente comprobada en `apps/dashboard/IMAGENES-CREDITOS.md` **antes** de publicar.
- Con sentido para la sección: torre (ventas), México de noche (datos), tráfico (marketing), chispas (lo que se
  construye), oficinas encendidas (agentes y recursos), cámara (seguridad),
  computadora cuántica («¿Necesitas más manos?») y red mundial de fibra (recursos de la portada).
- Graduadas a una sola voz: casi monocromas y frías, negro a 0. Los archivos van en `public/portada/base/`.
- Sin cohetes ni planetas de adorno, y sin insinuar el respaldo de nadie.
- Páginas interiores: `LandingNav` pone la foto con `Cabeza`, según la ruta. No hay que declararla.
- Entrada de la portada: vidrio líquido negro (`Entrada`, `vidrioLiquido.ts`), con imagen fija de respaldo.
- Apoyos (`Apoyos`): la segunda pantalla de la entrada, también sobre negro. Las líneas son un solo lienzo que baja desde la entrada y
  se atenúa detrás del anillo de Omona, un tubo del mismo vidrio negro con filos casi blancos (`anilloApoyos.ts` funde las posturas
  del render). Los logos oficiales van debajo, planos y quietos. `--aire` dice cuánto se separan de Ventas; ahí mismo crece la luz.
  Quitar un apoyo es borrar su línea en `APOYOS`.
- Logos de terceros: arte oficial, sin recolorear.

## 5. Movimiento

Lo que está bajo el pliegue aparece una vez. Ningún fondo se dibuja según el scroll ni se queda
fijo: la página sube y ya. El vidrio y el anillo se mueven con el tiempo y se detienen fuera de pantalla o mientras la página se mueve. Con `prefers-reduced-motion` todo
queda quieto y completo.

## 6. Antes de publicar

Contraste AA medido contra el píxel real de la foto, a 1440 y 390; sin desborde horizontal; letra solo D-DIN; nada
menor a 14 px; ningún azul en la interfaz.

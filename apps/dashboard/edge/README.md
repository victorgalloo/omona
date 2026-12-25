Origen público de lectura, sin rutas de dominio. Preparar primero edge/privado según el núcleo privado de empresas, sin versionar el índice ni sus insumos. Desde un clon con Node 24 y npm 11, sin archivos de entorno ni credenciales:

    npm ci --no-audit --no-fund
    npm ci --prefix apps/dashboard/edge --workspaces=false --no-audit --no-fund
    sh apps/dashboard/edge/build.sh

El build compila Next, usa el catálogo local sin filas (metadatos y diccionario de columnas) y DENUE agregado por entidad, genera HTML, Flight, Markdown e imágenes, verifica las huellas y hace dry-run. No sube nada. Desplegar solo con la cuenta Omona confirmada usando el Wrangler fijado en edge, deploy --config apps/dashboard/edge/wrangler.jsonc. Verificar la versión con x-omona-web y el inventario de assets contra edge/out/manifest.json. No gestionar rutas o DNS desde esta configuración. Solo omona.tech sirve páginas indexables (se respetan exclusiones por página); www devuelve 308 al raíz con ruta y consulta. El host de prueba lleva noindex global y robots restrictivo. Otros hosts: 421. No hay fetch al origen anterior; el único destino es ASSETS. Para revertir usar la versión guardada antes del despliegue con sus assets, comprobando primero la versión activa y las dependencias de tráfico.

Las filas por fuente (/datos/v1/filas y /datos/v1/filas/fuentes, herramientas MCP filas y fuentes_filas) salen de edge/privado/filas.mjs y edge/privado/filas; el build comprueba la huella de cada paquete. Para retirar una fuente se rehace el catálogo sin sus paquetes y se publica de nuevo. Las cuatro fuentes de Banxico se reproducen con su autorización general: cada respuesta cita al Banco de México, su dirección, la serie, la unidad y el corte. El build falla si edge/privado es anterior a ellas.

El directorio (/datos/v1/directorio, herramienta MCP directorio) sale de edge/privado/directorio.mjs y edge/privado/directorio. SELLO fija el manifiesto y el manifiesto fija la huella de los demás archivos; el build falla si falta algo. Las listas del SAT se recargan cada mes con una rutina que cambia solo SELLO y esos archivos sobre la versión activa: antes de compilar hay que partir del edge/privado vigente o se regresaría a un corte viejo.

GET/HEAD para búsqueda y ficha por RFC; POST solo para MCP de lectura en /datos/mcp. No confundir catálogo y cobertura. Comprobar retiro por fuente en réplica antes de desplegar y verificar tanto el código privado como el público. Sin conexión al backend histórico.
En padrones históricos la fecha inicial y el territorio corresponden al registro, no a la fundación ni al domicilio de la empresa. Verificar también la retirada de cada padrón en la interfaz y la continuidad de RFC compartidos.

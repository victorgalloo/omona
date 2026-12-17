Origen público de lectura, sin rutas de dominio. Desde un clon limpio con Node 24 y npm 11, sin archivos de entorno ni credenciales:

    npm ci --no-audit --no-fund
    npm ci --prefix apps/dashboard/edge --workspaces=false --no-audit --no-fund
    sh apps/dashboard/edge/build.sh

El build compila Next, usa el catálogo local sin filas (metadatos y diccionario de columnas) y DENUE agregado por entidad, genera HTML, Flight, Markdown e imágenes, verifica las huellas y hace dry-run. No sube nada. Desplegar solo con la cuenta Omona confirmada usando el Wrangler fijado en edge, deploy --config apps/dashboard/edge/wrangler.jsonc. Verificar la versión con x-omona-web y el inventario de assets contra edge/out/manifest.json. No gestionar rutas o DNS desde esta configuración. Solo omona.tech sirve páginas indexables (se respetan exclusiones por página); www devuelve 308 al raíz con ruta y consulta. El host de prueba lleva noindex global y robots restrictivo. Otros hosts: 421. No hay fetch al origen anterior; el único destino es ASSETS. Para revertir usar la versión guardada antes del despliegue con sus assets, comprobando primero la versión activa y las dependencias de tráfico.

Solo GET/HEAD. La muestra de empresas del Ayuntamiento de Puebla (Libre Uso MX, corte 2026-12-12) reproduce la selección pública de personas morales; vive en fragmentos de la portada, no habilita búsquedas de servidor. Sin listados completos, paquetes, sesiones, formularios remotos, cobros ni MCP. No importar filas al catálogo ni conectar el backend anterior.

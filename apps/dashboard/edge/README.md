Origen público de lectura, sin rutas de dominio. Desde un clon limpio con Node 24 y npm 11, sin archivos de entorno ni credenciales:

    npm ci --no-audit --no-fund
    npm ci --prefix apps/dashboard/edge --workspaces=false --no-audit --no-fund
    sh apps/dashboard/edge/build.sh

El build compila Next, usa el catálogo local sin filas (metadatos y diccionario de columnas) y DENUE agregado por entidad, genera HTML, Flight, Markdown e imágenes, verifica las huellas y hace dry-run. No sube nada. Desplegar solo con la cuenta Omona confirmada usando el Wrangler fijado en edge, deploy --config apps/dashboard/edge/wrangler.jsonc. Verificar la versión con x-omona-web y el inventario de assets contra edge/out/manifest.json. No añadir rutas: noindex global. Para revertir, restaurar la versión anterior comprobada o desactivar workers.dev si fue el primer alta y no tiene dependientes.

Solo GET/HEAD. Sin búsqueda por empresa, listados, paquetes, sesiones, formularios, cobros, MCP ni conexiones a servicios de datos. No conectar el backend anterior. Los nuevos cortes se revisan y sanean antes de reemplazar los JSON; no importar filas, filtros, ejemplos ni SQL. El sitio con dominio requiere validación separada y política de indexación por host.

Fichas públicas de Datos MX

Es presentación del dashboard, no una réplica del servicio de datos. No se versionan insumos, catálogos adicionales, fragmentos, secretos ni archivos de cuenta. Solo desplegar en la cuenta propia de Omona con el nombre y el servicio de wrangler.jsonc. No hay rutas de zona. El origen workers.dev siempre emite noindex; solo el middleware de /datos/empresa/:rfc sirve HTML indexable y descarta cookies, parámetros y cabeceras de la respuesta salvo controles explícitos. El middleware actúa antes de beforeFiles porque una reescritura declarativa no permite restringir por método ni volver a Next ante un error del origen. Las solicitudes de navegación RSC siguen en Next, sin ISR.

Construcción desde la raíz (Node 24, dependencias del lock, esbuild 0.27.3 y Wrangler 4.157.0):

    (cd apps/dashboard && npx next build)
    cd fichas
    node -r tsx/cjs test.cjs
    node build.cjs
    node build.cjs --local
    node precompute.mjs "$ADAPTADOR_PUBLICO"
    wrangler types
    wrangler deploy --dry-run

ADAPTADOR_PUBLICO es la ruta absoluta al adaptador local aprobado, sin red, que exporta get(rfc) para detalle completo y fuentes() para el catálogo sobre paquetes ya públicos. No subirlo. Comprobar la tanda, privacidad, la ruta y la cuota antes de desplegar. No reutilizar dist tras cambiar una plantilla. El límite de la primera tanda es 10,000; si crece, revisar el presupuesto de archivos y mantener SSR fuera del lote, sin ampliar por cuenta propia. Ante una interrupción inspeccionar dist/staging antes de repetir.

Cada petición válida obtiene por binding los dos documentos públicos vigentes. SHA-256 de RFC, respuesta y catálogo decide si aplica el fragmento precalculado; la caché de SSR incorpora además el id de despliegue. No se sirve una versión anterior cuando cambia el contenido o se retira una empresa. Los enlaces de vecindad corresponden al último índice de listados del sitio: regenerar junto con ese índice, la plantilla, la navegación o las fuentes tipográficas. Ningún recurso depende de chunks de Next. Un fallo de red, timeout, versión desconocida o 5xx devuelve el control al render de Next sin redirección ni nueva consulta al Worker HTML. Ambos caminos requieren que funcione el servicio de datos.

Publicación: verificar identidad y cuenta única, desplegar primero el Worker aislado con wrangler deploy, releer versión, comprobar noindex y denegación de acceso a archivos, pruebas de ficha y noindex fuera de tanda, después ensayo y publicación del sitio por Orca. Comprobar en el dominio final X-Omona-HTML, canonical, RSC y robots. Para retirar la intervención del Worker restaurar el despliegue anterior del sitio o desplegar con FICHAS_NEXT=1. No revertir el cambio anterior que quitó ISR. Una reversión del Worker no revierte datos ni vinculaciones externas. Vigilar invocaciones, CPU, errores, cuota de cuenta y las escrituras ISR por separado.

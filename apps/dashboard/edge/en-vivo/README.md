# Motor de /datos/en-vivo

Worker aparte (`omona-en-vivo`) que contesta `omona.tech/datos/en-vivo/api/*`. No comparte código, memoria ni datos con `omona-origen-1712`.

- `src/motor.mjs`: rutas, copia compartida y cuota diaria de aviones (un Durable Object, `Reparto`). No guarda historial: la última copia vive en memoria y en la caché, y la de aviones se borra a los 5 minutos.
- `src/fuentes.mjs`: aviones (adsb.lol, ODbL), barcos (Fintraffic, CC BY 4.0), sismos (USGS), puntos de calor (NASA FIRMS).
- `src/aerolineas.mjs`: lista permitida. Un vuelo que no es de aquí no se muestra: ni particulares, ni militares, ni los marcados PIA o LADD.
- `src/satelite.mjs`: busca la toma de Sentinel-2 más limpia del año y recorta un cuadro del archivo abierto.
- `src/camaras.mjs`: lista cerrada de cámaras de operadores oficiales.
- `fijos.py`: arma lo que va en `publico/` (luces de noche, MapLibre, lugares, ejemplos). No está en git.

Aviones: apagados hasta tener una llave de adsb.lol a nombre de Omona. La llave anónima no sirve: la fuente la rechaza desde Cloudflare
(«anonymous keys cannot be used through Cloudflare or WARP»), y sin llave la cuota se cuenta por IP, que aquí es compartida.
Para prenderlos: `wrangler secret put ADSBLOL_LLAVE`, `TOPE_AVIONES` por debajo del límite diario de la llave, quitar `aviones` de `APAGADO` y publicar.
Para apagar una capa: su nombre en `APAGADO` (`aviones`, `barcos`, `camaras`, `satelite`…), separadas por coma.

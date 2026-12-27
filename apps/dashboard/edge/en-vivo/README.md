# Motor de /datos/en-vivo

Worker aparte (`omona-en-vivo`) que contesta `omona.tech/datos/en-vivo/api/*`. No comparte código, memoria ni datos con `omona-origen-1712`.

- `src/motor.mjs`: rutas, copia compartida y cuota diaria de aviones (un Durable Object, `Reparto`). No guarda posiciones: viven en memoria y se retiran a los 5 minutos.
- `src/fuentes.mjs`: aviones (adsb.lol, ODbL), barcos (Fintraffic, CC BY 4.0), sismos (USGS), puntos de calor (NASA FIRMS).
- `src/aerolineas.mjs`: lista permitida. Un vuelo que no es de aquí no se muestra: ni particulares, ni militares, ni los marcados PIA o LADD.
- `src/satelite.mjs`: busca la toma de Sentinel-2 más limpia del año y recorta un cuadro del archivo abierto.
- `src/camaras.mjs`: lista cerrada de cámaras de operadores oficiales.
- `fijos.py`: arma lo que va en `publico/` (luces de noche, MapLibre, lugares, ejemplos). No está en git.

Llave de aviones: secreto `ADSBLOL_LLAVE` del Worker. Sin ella la fuente contesta 429, porque cuenta por IP y la de Cloudflare es compartida.
La llave anónima dura 30 días. `TOPE_AVIONES` debe quedar por debajo del límite diario de la llave.
Para apagar una capa: `APAGADO` con su nombre (`aviones`, `barcos`, `camaras`, `satelite`…), separadas por coma.

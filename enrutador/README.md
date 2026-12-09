# Enrutador chico→grande (rotador)

Cada mensaje al modelo más barato que lo resuelva. Lo simple lo contesta Nemotron Nano 3 (Bedrock, sin razonamiento); lo delicado (montos, fiscal, apartados, fechas) va al modelo grande con las reglas del giro; quejas, amenazas, datos sensibles, órdenes al agente o duda van a una persona sin contestar. Si el chico falla, tarda o su respuesta no pasa las reglas de salida, sube al grande.

- `enrutador.py`: núcleo (Python, boto3 Converse, perfil `omona-bedrock`). `responder(mensaje, giro, historial)` y `tarea_mecanica(...)`.
- `guardas.json`, `giros/*.json`, `config.json`: reglas y modelos; los lee también el server (`apps/server/src/ai/router.ts`).
- Reglas de salida: sin promesas, sin pedir datos sensibles, sin fugas del prompt, fechas solo de la información y cada monto sale de la información o de la cuenta que la respuesta muestra.
- Registro: un renglón por decisión en `$OMONA_ENRUTADOR_DIR/registro.jsonl` (ruta, motivo, modelo, tokens, US$, ms). Gasto por día en `gasto-AAAA-MM-DD.json`.
- Interruptor: `python3 enrutador.py apagar` (o `OMONA_ENRUTADOR=apagado`) → todo al modelo de hoy. `prender` lo regresa. Tope diario: `tope_diario_usd`.
- Server: apagado salvo `ROUTER_ENABLED=true` más `ROUTER_SMALL_BASE_URL`, `ROUTER_SMALL_API_KEY`, `ROUTER_SMALL_MODEL`.

Pruebas: `python3 -m unittest discover -s enrutador/pruebas` · `cd apps/server && node --import tsx --test tests/router.test.ts`.
Medición: `medir.py correr|juzgar|resumen --salida DIR` con `banco/` (96 mensajes inventados, 32 por giro, con trampas).
Piloto: `piloto.py` (clasificar sesiones de Omona, 7 noches; `piloto.py apagar` lo quita).

# Tokens por organización: dónde llama Omona a un modelo

Qué hay que anotar en `token_usage` (migración 012, borrador) para cobrar por organización. Este documento no
cambia código del servidor: dice dónde está cada llamada y qué falta para medirla. Renglones contra la rama
`feat/hermes-multiplayer` (desde `origin/main` en `d3df6c4`).

## Resumen

- Hay **una puerta principal**: `chatCompletion()` en `apps/server/src/ai/client.ts:30-46`. Seis de las ocho
  llamadas del servidor pasan por ahí. La respuesta del proveedor **sí trae el uso** (`response.usage` en la API
  compatible con OpenAI), pero la función lo tira: devuelve solo el texto (`client.ts:45`).
- La segunda puerta es el modelo chico del enrutador (`apps/server/src/ai/router.ts:148`), que **ya lee** el uso
  (`router.ts:153`) y lo deja en el log como `router_decision` (`router.ts:169`), pero no en la base. Está apagado
  salvo `ROUTER_ENABLED=true` (`router.ts:166`).
- La tercera es la transcripción de notas de voz con Groq (`apps/server/src/whatsapp/session-manager.ts:33`). Se
  cobra por audio, no por tokens; el código solo lee `text` (`session-manager.ts:45`).
- En casi todos los puntos el `orgId` ya está a la mano. Las excepciones: la demo pública (sin organización) y los
  dos lectores de onboarding, que no lo reciben como parámetro pero su ruta sí lo tiene.

## Tabla de llamadas

| # | Llamada (archivo:renglón) | Quién la usa | Proveedor | ¿Trae uso? | ¿Hay `orgId`? | `source` en `token_usage` |
|---|---|---|---|---|---|---|
| 1 | `ai/engine.ts:68` → `chatCompletion` | El agente de WhatsApp: `services/conversation.ts:75` y el chat de prueba `api/test-chat.ts:41` | El de `AI_BASE_URL` / `AI_MODEL` (`config.ts:15-17`; por omisión OpenAI, `gpt-5.6-terra`) | Sí, pero se tira en `client.ts:45` | Sí en `conversation.ts:75`. **No** en `test-chat.ts:41` (lo tiene en `test-chat.ts:29` y no lo pasa) | `whatsapp_agent` |
| 2 | `ai/router.ts:148` (modelo chico) | El mismo agente, antes del grande (`engine.ts:62`) | `ROUTER_SMALL_BASE_URL` (p. ej. Nemotron en Bedrock, `router.ts:8-9`) | **Sí**, ya lo lee (`router.ts:153`) | No llega: `routeMessage` (`router.ts:162`) no recibe `orgId`; `engine.ts` sí lo tiene | `router_small` (`model_role = 'worker'`) |
| 3 | `ai/demo-engine.ts:44` → `chatCompletion` | Demo pública: `api/test-chat.ts:12` y `index.ts:48` | Igual que 1 | Sí, se tira | **No hay organización** | `demo` (decidir a qué org se carga; ver pendientes) |
| 4 | `api/onboarding.ts:117` → `chatCompletion` | Configurar el agente platicando (`onboarding.ts:110`) | Igual que 1 | Sí, se tira | Sí (`onboarding.ts:114`) | `onboarding` |
| 5 | `api/leads.ts:145` → `chatCompletion` | Respuestas sugeridas de un lead (`leads.ts:125`) | Igual que 1 | Sí, se tira | Sí (`leads.ts:127`) | `suggested_replies` |
| 6 | `services/document-parser.ts:71` → `chatCompletion` | Subir un documento en onboarding (`onboarding.ts:44`, llamada en `onboarding.ts:80`) | Igual que 1 | Sí, se tira | La función no lo recibe (`document-parser.ts:40`); la ruta sí (`onboarding.ts:45`) | `document_parser` |
| 7 | `services/website-parser.ts:215` → `chatCompletion` | Leer el sitio del negocio (`onboarding.ts:12`, llamada en `onboarding.ts:17`) | Igual que 1 | Sí, se tira | La función no lo recibe (`website-parser.ts:164`); la ruta lo pide después de llamar (`onboarding.ts:20`) | `website_parser` |
| 8 | `whatsapp/session-manager.ts:33` (Groq, `whisper-large-v3`, `session-manager.ts:30`) | Nota de voz entrante (`session-manager.ts:182`) | Groq | No en lo que se lee hoy (solo `text`, `session-manager.ts:45`); la duración habría que pedirla o medirla del audio — sin verificar | Sí: corre dentro de la sesión de esa organización (`session-manager.ts:168`) | `transcription` (llenar `audio_seconds`) |
| — | `enrutador/enrutador.py:125` (Bedrock `converse`) | Herramienta de línea de comandos y piloto (`enrutador/piloto.py:25`, `enrutador/medir.py:44`); no corre en el servidor | Bedrock, perfil `omona-bedrock` (`enrutador/config.json`) | **Sí** (`enrutador.py:128`) | No aplica (pruebas) | No se anota |

Topes de salida que pide cada llamada hoy: 1 → 1024 (`engine.ts:11`); 2 → 600 (`router.ts:149`);
3 → 1024 (`demo-engine.ts:47`); 4 → 2048 (`onboarding.ts:157`); 5 → 500 (`leads.ts:154`); 6 → 4096
(`document-parser.ts:128`); 7 → 4096 (`website-parser.ts:271`). Por omisión, 1024 (`client.ts:38`).

## Qué anotar en cada renglón

Por llamada, un renglón en `token_usage`:

- `organization_id` — obligatorio. Es lo que hoy falta en 2, 6 y 7 (y en 1 desde el chat de prueba).
- `conversation_id` — en 1, 2 y 8 (ya existe en esos flujos).
- `source`, `model_role` (`orchestrator` para el modelo grande, `worker` para el chico), `provider`, `model`.
- `input_tokens` = `usage.prompt_tokens`; `output_tokens` = `usage.completion_tokens`;
  `cached_input_tokens` = `usage.prompt_tokens_details.cached_tokens` si viene.
- `usage_reported = false` cuando la respuesta no trae `usage` (que no se cuele un cero como si fuera real).
- `input_usd_per_1m` / `output_usd_per_1m` — copiados de `ai_models` en ese momento (precio congelado).
- `latency_ms`.

## El cambio mínimo, cuando se decida hacerlo (no está hecho)

1. `chatCompletion` (`client.ts:30`) devuelve `{ text, usage, model }` o recibe un `meter: { orgId, source,
   conversationId }` y escribe el renglón ahí mismo. Lo segundo toca menos archivos: las seis llamadas solo
   agregan el `meter`.
2. `routeMessage` (`router.ts:162`) recibe `orgId` y `conversationId` desde `engine.ts:62`; el `extra` que ya arma
   en `router.ts:187` tiene tokens y modelo.
3. `parseDocument` y `parseWebsite` reciben `orgId` desde sus rutas.
4. Antes de llamar al modelo grande, `org_budget_status(orgId)` (012) dice si la organización ya pasó su tope.
   Qué hacer cuando lo pasa (pasar a persona, contestar con el chico, avisar) es decisión de Victor.
5. La escritura en `token_usage` no debe tumbar la respuesta al cliente: si falla, se registra en el log y se
   sigue (igual que el trabajador del evento con PostHog, `worker/worker.py:81-101` del repo del evento).

## Diferencias con el trabajador del evento

- El evento llamaba a Bedrock `converse` y leía `usage.inputTokens` / `outputTokens` (`worker/worker.py:122-123`
  del repo del evento). Omona habla el formato de OpenAI (`client.ts:1`, `router.ts:18`): los nombres cambian
  (`prompt_tokens`, `completion_tokens`).
- El evento escribía `cm_uso` con la llave de servicio directo por REST (`worker/worker.py:184-186`). En Omona la
  API ya trabaja con la llave de servicio (`config.ts:10`); se escribe igual, siempre con `organization_id` en el
  renglón.

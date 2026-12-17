# Hermes Multiplayer → Omona: mapa tabla por tabla

Qué del módulo del Builder Day (repo `victorgalloo/hermes-multiplayer`, `supabase/schema.sql`) ya existe en
Omona, qué se extiende y qué es nuevo. La traducción a SQL está en
`supabase/migrations/012_hermes_multiplayer.sql` (**borrador, no aplicada**).

Referencias: «evento» = `supabase/schema.sql` del repo del evento; las migraciones de Omona van por número.

## En una mirada

| Tabla del evento | En Omona | Cómo |
|---|---|---|
| `cm_orgs` (evento:5-15) | `organizations` (001:5-12) | **Se extiende**: `parent_id`, `kind`, `orchestrator_model`, `worker_model` |
| — tope y margen (evento:12-13) | `organization_billing` | **Nueva** (aparte para que el margen no quede a la vista) |
| `cm_miembros` (evento:17-26) | `profiles` (001:15-22) | **Se reutiliza** para la organización principal |
| — varias orgs por persona | `organization_members` | **Nueva** |
| `cm_invitaciones` (evento:28-36) | `team_invites` (007:9-19) | **Se reutiliza** tal cual (ya trae vencimiento y token) |
| `cm_modelos` (evento:38-45) | `ai_models` | **Nueva** |
| `cm_conocimiento` (evento:47-55) | `knowledge_notes` + `agent_configs` (001:38-77) | **Nueva** para lo compartido; `agent_configs` sigue siendo lo propio del bot |
| `cm_uso` (evento:71-81, 455-456) | `token_usage` | **Nueva**, con precio congelado por renglón |
| `cm_bitacora` (evento:84-91) | `audit_log` | **Nueva**. `lead_activities` (009:77-94) es otra cosa: historia de un lead |
| `cm_tareas` (evento:57-68) | `tasks` (009:111-128) **no** es lo mismo | **Fuera de 012** (fase 2) |

## Tabla por tabla

### `cm_orgs` → `organizations` (se extiende)

- Omona ya tiene `organizations` con `name`, `slug`, `plan` (001:5-12), `trial_ends_at` (002:3-4) y
  `whatsapp_provider` (006:5-7). Es la tabla que lee todo: el middleware del server (`api/middleware.ts:164`) y el
  dashboard (`components/shared/AuthGuard.tsx:169`).
- Se le agrega el «padre»: `parent_id` y `kind` (`empresa` / `area` / `cliente`, igual que evento:8). Las
  organizaciones que ya existen quedan como empresa raíz sin padre, sin migrar datos.
- Diferencias a propósito:
  - `ON DELETE RESTRICT` en el padre, no `CASCADE` como el evento (evento:9): en producción, borrar una empresa no
    debe arrastrar en silencio a sus clientes. Hoy el borrado de cuenta lo hace `api/admin.ts:363`.
  - La base impide ciclos (disparador) y que una «empresa» tenga padre (restricción). El evento no lo impedía.
- Modelo por organización: `orchestrator_model` y `worker_model` (evento:10-11). `NULL` = el modelo de hoy
  (`AI_MODEL`, `apps/server/src/config.ts:17`), así que nada cambia para quien no los fije.

### Tope y margen → `organization_billing` (nueva)

- En el evento vivían en `cm_orgs` (evento:12-13) y el margen se escondía con permisos por columna
  (evento:178-180). En Omona eso rompería las lecturas `select('*')` de `organizations` (por ejemplo
  `apps/server/src/db/queries.ts:12`), así que van en tabla propia.
- `monthly_token_budget` nace en `NULL` = sin tope. El evento ponía 200000 (evento:12); aquí no, para no frenar al
  agente de quien ya está en producción. Margen por omisión 30, rango 0–500, igual que evento:13 y :318.
- Los miembros ven el tope; el margen solo sale por función y solo para la admin de la empresa (como
  evento:377).

### `cm_miembros` → `profiles` + `organization_members`

- Omona amarra cada persona a **una** organización: `profiles.organization_id` + `profiles.role` (001:15-22). Todo
  el server se apoya en eso: el middleware arma `{ orgId, role }` desde `profiles` (`api/middleware.ts:108-130`).
- El evento permitía varias organizaciones por persona (llave `user_id, org_id`, evento:25).
- Propuesta: `profiles` sigue siendo la organización principal y `organization_members` suma las extra (la
  persona de la agencia que atiende dos clientes). No se toca el flujo actual.
- `activo` del evento (evento:23) → `organization_members.active`. Para la principal, quitar acceso sigue siendo
  borrar al miembro como hoy (`api/team.ts:203`).

### `cm_invitaciones` → `team_invites` (se reutiliza)

- `team_invites` (007:9-19) ya hace lo mismo y mejor: trae `token` y `expires_at`. En el evento las invitaciones
  no vencían ni se podían cancelar (ARQUITECTURA.md del evento, sección 10); en Omona ya existe
  `DELETE /invites/:id` (`api/team.ts:130`).
- Falta solo invitar a una organización hija: la invitación ya lleva `organization_id`, basta con que la ruta
  acepte una org distinta a la del admin si es descendiente (validar con `is_org_admin`).

### `cm_modelos` → `ai_models` (nueva)

- Omona no tiene catálogo: el modelo sale de variables de entorno (`config.ts:15-17`) y los precios del
  enrutador de un JSON (`enrutador/config.json`). `ai_models` los junta. Precios vacíos hasta que la admin los
  capture (igual que el evento, `supabase/seed.sql:3` del evento).

### `cm_conocimiento` → `knowledge_notes` (nueva) + `agent_configs` (se queda)

- Lo propio de cada organización ya vive en `agent_configs`: `products_services` y `faqs` (001:50-55), lo que el
  bot usa para contestar.
- Lo nuevo es el alcance **empresa**: una nota que lee todo el árbol (evento:50, :198-204). `knowledge_notes`
  guarda ambas cosas con `scope = 'company' | 'organization'` y la base exige que una nota de empresa viva en la
  raíz.

### `cm_uso` → `token_usage` (nueva)

- Omona no guarda tokens en ningún lado: el server tira el uso que devuelve el proveedor
  (`apps/server/src/ai/client.ts:45`) y el enrutador solo lo deja en el log (`ai/router.ts:169`). Detalle en
  `tokens.md`.
- Cambios contra el evento: precio congelado en el renglón (el evento lo aplicaba al consultar), `source` para
  saber de qué parte salió la llamada, `cached_input_tokens`, `audio_seconds` para la transcripción y
  `usage_reported` para no confundir «no vino el dato» con «cero».

### `cm_bitacora` → `audit_log` (nueva)

- En el evento cada función escribía su renglón (`cm_log`, evento:147-151). En Omona las escrituras las hace la
  API con la llave de servicio, así que la bitácora la llenan disparadores en la base: membresías, tope y margen,
  árbol y modelos. Así queda renglón aunque el cambio venga del server.

### `cm_tareas` → fuera de 012

- La fila de tareas con orquestador y talacha (evento:57-68, trabajador `worker/worker.py`) es el producto del
  evento, no la base para medir. `tasks` de Omona (009:111-128) son compromisos del CRM, otra cosa. Cuando se
  decida traer la fila, va como 013 con nombre propio (por ejemplo `agent_jobs`) y su `source = 'multiplayer'` ya
  está previsto en `token_usage`.

## Roles

| Evento (evento:20) | Omona (001:19, 007:13) | Cómo queda |
|---|---|---|
| `admin_empresa` | `admin` en la organización raíz | Administra todo el árbol (`is_org_admin` sube por los ancestros) y ve costo y margen (`is_company_admin_of`) |
| `admin_org` | `admin` en un área o cliente | Administra su organización y lo que cuelgue de ella; no ve costos |
| `miembro` | `agent` | Ve y trabaja lo de su organización |
| `lector` | `viewer` | Solo lee |

No se agregan nombres de rol: la jerarquía hace la diferencia entre admin de empresa y admin de organización.
`requireRole` del server (`api/middleware.ts:265-273`) sigue funcionando igual.

## Choques

1. **Nombres.** Omona va en inglés (`organizations`, `profiles`, `team_invites`) y el evento en español con
   prefijo `cm_`. 012 sigue el estilo de Omona. Las pantallas del evento (`app.js`, `admin.js`) leen `cm_*` y
   llaman funciones `cm_*` (`app.js:95-99`, `admin.js:12-15`): no se pueden apuntar a Omona sin reescribirlas.
2. **Llaves.** El evento usa `gen_random_uuid()` (evento:6); Omona `uuid_generate_v4()` (001:2). 012 usa la de
   Omona. Los ids fijos de la semilla del evento (`seed.sql`) no se traen: son de demo.
3. **Backend con llave de servicio.** La API usa `SUPABASE_SERVICE_KEY` (`config.ts:10`), que salta RLS (008:2-4,
   `docs/p0-tenant-checkpoint.md`). Las políticas de 012 protegen al dashboard y a Realtime, **no** al server. Cada
   consulta nueva del server tiene que filtrar por `organization_id`, como pide el checkpoint P0. El trabajador
   del evento tenía el mismo hueco (ARQUITECTURA.md del evento, sección 10).
4. **`current_organization_id()` con jerarquía.** La 008 devuelve **una** organización (008:9-19) y todas las
   políticas de 008–011 comparan contra ella. 012 no la cambia: agrega `current_organization_ids()` y
   `visible_organization_ids()` para las tablas nuevas y suma una política de lectura en `organizations`.
   Consecuencia: la admin de una empresa **no** ve por RLS las conversaciones ni los leads de sus clientes.
   Abrirlo es cambiar las políticas de 008–011, y eso es decisión aparte (`pendientes.md`).
5. **Escrituras directas.** El evento dejaba escribir por funciones `security definer` llamadas desde el
   navegador (`cm_pedir`, `cm_invitar`, …, evento:219-365). Omona prohíbe toda escritura del navegador (008:95-108)
   y todo pasa por la API. 012 sigue a Omona: no trae funciones de escritura, solo de lectura.
6. **Demo pública.** El evento tiene cuentas con contraseña pública (`cm_es_demo`, evento:124-127) y conteos para
   anónimos (`cm_resumen_publico`, `cm_actividad_publica`, evento:408-420 y :596-606). Nada de eso pasa a Omona.
7. **Datos personales.** El evento enmascara correos, CURP, tarjetas y teléfonos antes de que la petición llegue a
   un modelo (evento:471-504). Omona, por diseño, manda la conversación completa al modelo. No se trae en 012;
   anotado en `pendientes.md`.

## Cómo se probó la 012

- Postgres 14 local en un contenedor sin red (imagen que ya estaba descargada), con una imitación mínima de
  Supabase: roles `anon` / `authenticated` / `service_role`, `auth.users`, `auth.uid()`, `auth.jwt()` y los
  privilegios por omisión de Supabase (`prueba-local/000_stub_supabase.sql`).
- Se aplicaron 001 a 011 y luego 012 **dos veces** (idempotencia): todo pasó.
- `prueba-local/prueba_012.sql`: 31 comprobaciones con datos ficticios (aislamiento entre clientes, entre
  empresas, admin de empresa contra admin de área, costo y margen ocultos, sin escrituras del navegador, tope del
  mes, ciclos, bitácora, borrados). Resultado: **31 de 31**. Se repite con `prueba-local/correr.sh`.
- Lo que la prueba **no** cubre: Realtime, PostgREST de verdad, el Auth real de Supabase y el volumen.

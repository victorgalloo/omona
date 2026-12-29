# Pendientes: lo que solo Victor decide, y el estado real del P0

## Decisiones de Victor

1. **El nombre.** «Hermes» es también el nombre del agente de código abierto de Nous Research (Hermes Agent). El
   propio sitio de Omona dice que sus agentes corren sobre Hermes Agent y que Victor le aporta código
   (`apps/dashboard/src/components/site/OpenSource.tsx:40` y `:60`, `apps/dashboard/src/lib/entidad.ts:88`).
   Vender un producto de Omona llamado «Hermes Multiplayer» se puede confundir con un producto de Nous Research o
   leerse como si fuera oficial. No revisé registros de marca. Opciones: dejar «Hermes Multiplayer» solo como
   nombre del proyecto del evento y ponerle al producto un nombre de Omona; o preguntarle a Nous Research. En el
   código de 012 no aparece la palabra «Hermes» en ninguna tabla ni función, así que el nombre se puede decidir
   después sin tocar la base.
2. **Organización de Omona en GitHub.** ¿Se crea (`omona-tech` y `omonatech` estaban libres el 10-dic-2026;
   `omona` es de un usuario ajeno) o el código sigue en `victorgalloo/omona`? Ver `mudanza.md`.
3. **Tope por omisión.** 012 deja `NULL` = sin tope para todas las organizaciones (el evento ponía 200000 tokens,
   `supabase/schema.sql:12` del repo del evento). ¿Tope para todos, solo para clientes nuevos, o por plan
   (`organizations.plan`, 001:9)?
4. **Qué pasa al llegar al tope.** ¿El agente de WhatsApp pasa la conversación a una persona, contesta con el
   modelo chico, o solo avisa? Hoy el enrutador ya pasa a persona cuando se acaba el gasto del día
   (`apps/server/src/ai/router.ts:176`).
5. **¿El consumo de un cliente cuenta también contra el tope de su empresa?** 012 hace lo mismo que el evento:
   cada organización contra su propio tope.
6. **¿La admin de una empresa ve las conversaciones y leads de sus clientes?** Hoy no (las políticas de 008–011
   comparan contra una sola organización). Abrirlo es reescribir esas políticas y tiene lado de privacidad para
   el cliente final.
7. **La demo pública** (`api/test-chat.ts:12`, `index.ts:48`) llama al modelo sin organización. ¿Se carga a una
   organización de Omona («demo») o no se mide?
8. **Historia de cobro al borrar una organización.** 012 usa `ON DELETE CASCADE` en `token_usage`, como el resto
   de Omona: si se borra una cuenta, se pierde su consumo. Si hace falta para facturar, cambiar a conservarlo.
9. **Ocultar datos personales antes del modelo.** El evento tapaba correos, CURP, tarjetas y teléfonos
   (`supabase/schema.sql:471-504` del repo del evento). En el agente de WhatsApp eso puede estorbar (necesita el
   correo para agendar). ¿Se trae, y para qué fuentes?
10. **Margen por omisión de 30 %** (como `supabase/schema.sql:13` del evento). ¿Se queda?
11. **Dónde vive la pantalla:** dentro del dashboard de `omona.tech` (recomendado) o en un subdominio aparte.
12. **Fecha de la final** del evento: sin ella no se puede fechar la limpieza del lado de SuperLeads.

## Estado real del aislamiento P0

### Lo que comprobé (solo lectura, 10-dic-2026 20:37, hora del centro)

Con la llave **pública** del dashboard (la que trae cualquier navegador que abre `https://omona.tech/login`),
contra el proyecto de Supabase al que apunta ese dashboard. Solo lecturas `GET`; sin escribir nada.

| Pregunta | Respuesta del proyecto | Qué dice |
|---|---|---|
| `rpc/current_organization_id` | 200, `null` | La función de la 008 **existe** |
| Función inventada (control) | 404 `PGRST202` | El sondeo distingue «existe» de «no existe» |
| `lead_activities`, `tasks` (009) | 200, `[]` | Existen |
| `profiles.tutorial_views` (010) | 200, `[]` | Existe |
| `broadcast_campaigns` (011) | 200, `[]` | Existe |
| Tabla inventada (control) | 404 `PGRST205` | Mismo control para tablas |
| `cm_orgs` | 404 `PGRST205` | El módulo del evento **no** está en Omona |

Lectura: la 008 corre completa dentro de una transacción (`BEGIN` en 008:6, `COMMIT` en 008:112), así que si se
aplicó como archivo, la función y las políticas entraron juntas. Además las políticas de 009 usan esa función
(009:221-223) y 009 sí está. **Todo apunta a que la 008 está aplicada**, pero eso es inferencia, no prueba.

Hallazgo chico: con la llave pública, `current_organization_id()` **se puede ejecutar** (devuelve `null`). La 008
quería dejarla solo para usuarios con sesión (008:21-22), pero en Supabase los privilegios por omisión le dan
permiso directo al rol `anon` y quitarlo de `PUBLIC` no basta. No filtra nada (sin sesión no hay organización),
pero la intención no se cumple. Lo reproduje en local (prueba 22 de `prueba-local/prueba_012.sql`); 012 quita el
permiso de `anon` explícitamente en sus funciones.

### Lo que no pude comprobar

- **Las políticas mismas** (que las viejas «FOR ALL» de 001 se hayan borrado y estén las «read own org» de 008) y
  **que el navegador ya no pueda escribir** (los `REVOKE` de 008:95-108). La llave pública no deja ver
  `pg_policies` ni permisos, y comprobar la escritura exige intentar una escritura: no lo hice.
  **Sin dato.** Haría falta, con accesos de Omona, una de estas:
  - token de la API de administración de Supabase de la cuenta de Omona (solo lectura) para correr
    `select tablename, policyname, cmd, roles from pg_policies where schemaname = 'public'` y
    `select has_table_privilege('authenticated', 'public.leads', 'INSERT')`;
  - o una conexión de solo lectura a la base de Omona.
- **Que el server use el mismo proyecto** que el dashboard. Su configuración vive en el EC2 `omona-server` y el
  puerto 22 no respondió ni desde el servidor de Hermes ni desde la Mac (abrirlo es cambiar la red del EC2; no lo
  hice). **Sin dato.**

### Lo que sigue abierto en el código (no es de base)

- `docs/p0-tenant-checkpoint.md` dice que la 008 «no fue aplicada» (renglón 111); con lo de arriba, ese documento
  quedó viejo en ese punto.
- Los helpers de mensajes siguen sin `orgId`, que era el punto donde quedó el P0
  (`docs/p0-tenant-checkpoint.md:166-195`): `addMessage` (`apps/server/src/db/queries.ts:119`),
  `getRecentMessages` (`:126`), `getMessages` (`:131`) y `messageExists` (`:169`) filtran solo por conversación
  o por id de WhatsApp.
- El chat de prueba sigue llamando `generateResponse(agentConfig, conv.id)` sin `orgId`
  (`apps/server/src/api/test-chat.ts:41`), otro punto que el checkpoint marcaba (`:193`).
- Mientras eso no se cierre, sumar `token_usage` y `knowledge_notes` es sumar más tablas que el server tiene que
  filtrar a mano. Por eso en `mudanza.md` el paso 2 (cerrar P0) va antes de aplicar 012.

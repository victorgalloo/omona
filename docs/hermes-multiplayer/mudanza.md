# Mudanza: que Hermes Multiplayer quede del lado de Omona

Victor, 10-dic-2026, 19:50, sobre de quién es el producto: «de omona». Este plan lo lleva a cuentas de Omona sin
mover la entrada del evento, que está congelada con sus ligas. Nada de esto está ejecutado.

Quién: **Victor** = lo hace él o lo autoriza; **Ricardo** = basta su sí en lo de SuperLeads (misma autoridad);
**agente de Omona** = lo puede hacer un agente con cuentas de Omona una vez que haya sí.

## Lo que hay hoy (comprobado el 10-dic-2026)

- Base: tablas `cm_*` dentro del proyecto `lleva-queso` de la organización de SuperLeads en Supabase (dato del
  encargo; no entré a ese proyecto porque es de SuperLeads). El esquema instala además un disparador sobre
  `auth.users` de ese proyecto (`cm_al_registrarse`, `supabase/schema.sql:279-281` del repo del evento).
- Repo: `victorgalloo/hermes-multiplayer`, público, con la demo en GitHub Pages (`README.md:7` del repo del evento).
- Trabajador: `worker/worker.py` corriendo en el servidor de Hermes desde las 20:27 del 10-dic (proceso vivo; su
  log marcaba tareas a las 20:45). Lee la llave de servicio del evento de `~/.config/supabase-builderday`
  (`worker/worker.py:11`) y llama a Bedrock en `us-east-1` (`worker/worker.py:13`) con las credenciales de AWS que
  tenga la máquina. Manda medidas a PostHog si hay llave (`worker/worker.py:70-79`).
- Omona: ya tiene su proyecto de Supabase en producción (el que usa `omona.tech/login`). Ahí **no** existe
  `cm_orgs` (sondeo de solo lectura con la llave pública, `pendientes.md`).

## Base: ¿transferir el proyecto o recrear el esquema?

**Recrear el esquema en el proyecto de Omona (migración 012). No transferir.**

- La documentación oficial dice que una transferencia «changes the project's organization. The project keeps its
  data, default URL, and API keys» — mueve el proyecto **entero**, se hace «one project at a time» y «has no
  undo». Pide ser Owner de la organización de origen, estar en la de destino con la misma cuenta, y la bloquea,
  entre otras cosas, una conexión con GitHub. Fuente: https://supabase.com/docs/guides/platform/project-transfer
  (página marcada «Updated Nov 30, 2026», leída el 10-dic-2026).
- El módulo no es un proyecto: son tablas dentro de `lleva-queso`. Transferir ese proyecto se llevaría a Omona
  todo lo demás que SuperLeads tenga ahí (no lo revisé: es cuenta de SuperLeads). Va contra la regla de que cada
  marca vive aparte.
- Para copiar datos entre proyectos la guía oficial es «Migrating within Supabase»
  (https://supabase.com/docs/guides/platform/migrating-within-supabase, leída el 10-dic-2026). No hace falta: la
  semilla del evento es ficticia (`supabase/seed.sql:1` del repo del evento) y no hay datos de clientes que
  traer.
- **Proyectos gratis:** «You are entitled to two active free projects. Paused projects do not count towards your
  quota», y en una organización se suman los de todos los miembros Owner o Admin. Fuente:
  https://supabase.com/docs/guides/platform/billing-faq («Updated Dec 8, 2026», leída el 10-dic-2026). Cuántos
  ocupa hoy la cuenta de Omona: **sin dato** (no hay token de la API de administración de Omona en esta
  máquina). Recrear en el proyecto que ya existe **no gasta ningún proyecto**; un proyecto nuevo solo para esto sí
  gastaría uno.

## Pasos

| # | Paso | Quién | ¿Sí de Victor? |
|---|---|---|---|
| 1 | Revisar el PR en borrador (esta rama) y decidir lo de `pendientes.md` | Victor | Sí |
| 2 | Cerrar el P0 de aislamiento antes de sumar tablas: verificar las políticas de 008 en producción y los pendientes de `docs/p0-tenant-checkpoint.md` (helpers de mensajes, 17 usos) | Agente de Omona + Victor | Sí, para tocar producción |
| 3 | Probar 012 en una base de pruebas de Omona (rama de Supabase o proyecto pausable), no en producción. Ojo: un proyecto nuevo cuenta contra los 2 gratis | Agente de Omona | Sí (puede gastar un proyecto) |
| 4 | Aplicar 012 en producción con `deploy/ec2/apply-migrations.sh` o el editor SQL, con respaldo antes | Victor | **Sí** |
| 5 | Medir tokens: los cambios de `tokens.md` en `apps/server`, en otra rama y otro PR | Agente de Omona | Sí al PR |
| 6 | Llaves: el trabajador de Omona usa la llave de servicio del server de Omona (vive en el `.env` del EC2 `omona-server`) y Bedrock con el perfil `omona-bedrock` (`enrutador/config.json`). Nunca `~/.config/supabase-builderday` | Agente de Omona | No (solo cuentas de Omona) |
| 7 | Trabajador: si se trae la fila de tareas (013, fase 2), corre en el EC2 de Omona junto al server, no en el servidor de Hermes | Agente de Omona | Sí, al desplegar |
| 8 | Dominio: pantalla dentro del dashboard de Omona (Vercel, `omona.tech`) — por ejemplo una sección para admins — en vez de un sitio aparte | Victor decide; agente construye | Sí |
| 9 | Repo: el código de producto vive en `victorgalloo/omona` (esta rama). `victorgalloo/hermes-multiplayer` se queda congelado como entrada del evento | — | Ver pendientes (organización de GitHub) |
| 10 | Limpieza en SuperLeads (sección siguiente) | Victor o Ricardo | **Sí** |

## Repo: ¿a qué cuenta?

- Hoy no hay organización de Omona en GitHub: las dos organizaciones a las que pertenece la cuenta son de otras
  marcas, una de ellas SuperLeads (consulta `gh api user/orgs`, 10-dic-2026). El nombre `omona` ya es de un usuario ajeno; `omona-tech` y `omonatech` no
  existían ese día (respuesta 404 de la API de GitHub; no está apartado, cualquiera puede tomarlo).
- No transferir `hermes-multiplayer` mientras la entrada del evento esté viva: GitHub redirige las ligas del repo
  pero «we don't redirect GitHub Pages associated with the repository»
  (https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository, leída el
  10-dic-2026). La demo del evento se rompería.
- Recomendación: el producto sigue en `victorgalloo/omona` (ya es de Omona). Si Victor quiere organización de
  Omona en GitHub, se crea y se transfiere `omona` completo después, con las ligas redirigidas.

## Qué se borra del lado de SuperLeads, y cuándo

**Cuándo:** después del evento **y** de la final. Fecha de la final: **sin dato** (no aparece en el repo del
evento ni en el encargo). Antes de borrar: guardar las capturas y cifras del evento, que ya están en
`docs/avance/` y `docs/COMO-LO-HICIMOS.md` del repo del evento.

**Quién:** Victor o Ricardo (es cuenta de SuperLeads). No lo ejecuta ningún agente de Omona.

**Orden sugerido:**

1. Parar el trabajador del evento en el servidor de Hermes (el proceso de `worker/worker.py`).
2. En `lleva-queso`: quitar primero el disparador `cm_al_registrarse` de `auth.users` (es lo único del módulo que
   corre cada vez que alguien se registra en ese proyecto), luego quitar `cm_tareas`, `cm_uso` y
   `cm_conocimiento` de la publicación de Realtime (`schema.sql:582-592`), luego las funciones `cm_*` y al final
   las tablas `cm_*`.
3. Borrar en ese proyecto los usuarios de demo del evento (correos `@demo.constanza.app`, `schema.sql:126`).
4. Revocar la llave del evento y borrar `~/.config/supabase-builderday` de la máquina.
5. PostHog: revisar de qué proyecto es la llave de `~/.config/hermes-multiplayer/posthog_project_key` (**sin
   dato**: no la abrí). Si es de SuperLeads, se borra ahí; si se quiere medir en Omona, se usa una de Omona.
6. Bedrock: revisar con qué cuenta de AWS llamó el trabajador (usa las credenciales de la máquina, **sin dato** de
   cuál). Si fue la de SuperLeads, las llamadas de Omona en adelante van por `omona-bedrock`.
7. El repo `victorgalloo/hermes-multiplayer` **no** se borra: es la evidencia pública del evento. Cuando ya no
   haga falta la demo, se archiva (solo lectura) con una nota que apunte a Omona.

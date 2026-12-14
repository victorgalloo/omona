# Omona

[Español](#español) · [English](#english) · [Datos MX](https://omona.tech/datos) · [GitHub: omona-datos-mx](https://github.com/victorgalloo/omona-datos-mx)

## Español

[Omona](https://omona.tech/) ayuda a las empresas a detectar riesgos de seguridad y automatizar tareas comerciales. **Datos MX** permite consultar fuentes oficiales de México desde el navegador, una aplicación o un agente de IA.

### Para tu empresa

- **[Ciberseguridad defensiva](https://omona.tech/seguridad).** ¿Alguien podría hacerse pasar por tu empresa al enviar una factura? Empieza por revisar tu dominio. Una revisión interna de código, nube, correo o agentes requiere alcance acordado y autorización firmada.
- **[Empleados digitales](https://omona.tech/comercial-ia).** Son programas que se encargan de una tarea concreta, como dar seguimiento a una cotización o recordar una cita. El asistente de WhatsApp es una de las piezas de este repositorio.
- **[Datos MX](https://omona.tech/datos).** Antes de evaluar a un proveedor, busca su RFC de persona moral (12 caracteres) y revisa la fecha y el enlace oficial de cada hallazgo. Una coincidencia de nombre no identifica a la empresa. No encontrar registros tampoco acredita cumplimiento.

### Para desarrollar

Este monorepo contiene el sitio y el panel en Next.js ([apps/dashboard](apps/dashboard)), la API comercial y la integración de WhatsApp en Node.js y Hono ([apps/server](apps/server)), [tipos compartidos](packages/shared) y [migraciones de Supabase](supabase/migrations). El sitio consulta Datos MX como servicio separado. Clonar este repositorio no instala el servicio ni descarga sus bases.

La consulta pública de Datos MX es gratuita y no requiere llave. Usa [REST con OpenAPI](https://omona.tech/datos/openapi.json) o conecta un cliente MCP por Streamable HTTP a `https://omona.tech/datos/mcp`. Consulta los [ejemplos de integración](https://github.com/victorgalloo/omona-datos-mx) y los [límites y avisos](https://omona.tech/datos/llms.txt).

## English

[Omona](https://omona.tech/) helps businesses spot security risks and automate sales tasks. **Datos MX** makes official Mexican records searchable from a browser, an application or an AI agent.

### For businesses

- **[Defensive security](https://omona.tech/en/security).** Could someone impersonate your business when sending an invoice? Start with your domain. Internal reviews of code, cloud infrastructure, email or AI agents require an agreed scope and signed authorization.
- **[Sales automation](https://omona.tech/en/commercial-ai).** Each digital employee is a program with a specific job, such as following up on a quote or sending an appointment reminder. The WhatsApp assistant is one component of this repository.
- **[Datos MX](https://omona.tech/datos).** Before assessing a supplier, look up its 12-character corporate tax ID (RFC). Check the date and official source for each record. A name match alone cannot establish identity, and no results do not prove compliance.

### For developers

This monorepo contains the Next.js website and dashboard (`apps/dashboard`), the Node.js and Hono sales API and WhatsApp integration (`apps/server`), shared TypeScript types (`packages/shared`) and Supabase migrations (`supabase/migrations`). The site calls Datos MX as a separate service. Cloning this repo does not install that service or download its datasets.

Public queries are free and require no API key. Use [REST with OpenAPI](https://omona.tech/datos/openapi.json) or point a Streamable HTTP MCP client at `https://omona.tech/datos/mcp`. See the [integration examples](https://github.com/victorgalloo/omona-datos-mx) and [usage notes](https://omona.tech/datos/llms.txt).

## Ejemplo · Example

¿El presupuesto de una dependencia indica cuánto gastó? Antes de comparar montos, comprueba el corte, los filtros y las advertencias. Presupuesto aprobado no equivale a gasto ejercido.

How much did an agency actually spend? Check the reporting date, filters and caveats before comparing amounts. An approved budget is not actual spending.

```bash
curl -fsS 'https://omona.tech/datos/v1/fuentes/presupuesto-federal' |
  jq -e '{institucion, corte, liga_oficial, avisos,
          tablas: [.tablas[] | {nombre, filtros}]}'
```

Con `curl` y `jq` obtienes la ficha de la fuente, no los montos. Busca `gasto_dependencia` para elegir filtros. En MCP usa `describir_fuente` con `{"slug":"presupuesto-federal"}`.

With `curl` and `jq` you get source metadata, not amounts. Look for `gasto_dependencia` to choose filters. In MCP, call `describir_fuente` with `{"slug":"presupuesto-federal"}`.

## Desarrollo local · Local development

Node.js ≥ 20 · npm 10.9.4 · Turborepo

```bash
git clone https://github.com/victorgalloo/omona.git
cd omona
npm install
```

Para el panel y el servidor comercial, usa un proyecto de Supabase de desarrollo y aplica las migraciones en orden. Configura las variables de cada aplicación siguiendo la tabla. Nunca expongas la clave de servicio al navegador ni subas credenciales a Git.

For the dashboard and sales server, use a development Supabase project and apply migrations in order. Configure each app as shown below. Never expose the service key to the browser or commit credentials.

| Aplicación / App | Plantilla / Template | Variables |
| --- | --- | --- |
| `apps/server/.env` | [Server](apps/server/.env.example) | `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, `AI_API_KEY` · Ajusta según proveedor / Set for your provider: `AI_BASE_URL`, `AI_MODEL` |
| `apps/dashboard/.env.local` | [Dashboard](apps/dashboard/.env.example) | `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` |

| Comando / Command | Función / Purpose |
| --- | --- |
| `npm run dev` | Desarrollo conjunto / Run both apps |
| `npm run dev:dashboard` | Sitio y panel / Website and dashboard (localhost:3000) |
| `npm run dev:server` | API comercial / Sales API (localhost:3001) |
| `npm run build` | Compilar los espacios de trabajo / Build workspaces |
| `npm run build:dashboard` · `npm run build:server` | Compilar por aplicación / Build one app |
| `npm run start` | Iniciar el servidor comercial / Start the sales server |

Todos los derechos reservados · All rights reserved.

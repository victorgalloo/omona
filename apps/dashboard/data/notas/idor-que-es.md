---
title: Qué es IDOR y cómo cerrarlo en tu app
description: IDOR es cambiar un número en la dirección y ver lo de otra persona. Revísalo con dos cuentas y ciérralo en Node y Supabase, con código que corrimos.
date: 2026-12-29
tags: IDOR, seguridad de aplicaciones, control de acceso, Supabase RLS, Node
image: /blog/idor-que-es/pedido-de-otra-persona.svg
imageMovil: /blog/idor-que-es/pedido-de-otra-persona-movil.svg
imageAlt: Ana pide el pedido 1002, que es de Bety. Sin revisar de quién es, la app se lo muestra; al revisarlo, contesta 404, no encontrado.
faq: si
---

# Qué es IDOR y cómo cerrarlo en tu app

**IDOR es cuando alguien cambia un número en la dirección y ve lo de otra persona.** Pasa cuando la app recibe el número de un pedido, una factura o un archivo y lo entrega sin revisar de quién es. Las siglas vienen del inglés *insecure direct object reference*.

Si deja ver datos de tus clientes, va entre las primeras fallas por cerrar. El arreglo: antes de contestar, la app revisa que ese dato sea de quien lo pide.

**¿Un cliente te pidió un pentest o SOC 2?** Esta prueba no los sustituye: revisa una sola falla, y te ayuda a llegar con ella cerrada. Para lo que te pidieron, mira [qué es un pentest](/pentesting) o [qué es SOC 2](/soc-2-iso-27001).

- **Si no programas:** tú puedes hacer una primera prueba con dos cuentas. Viene primero, sin código, y dice qué pedirle después a quien programa.
- **Si programas:** después está el código que falla y el corregido, en Node y en Postgres. Lo corrimos con dos cuentas inventadas y cada resultado de esta nota salió de esa prueba. La regla para Supabase la probamos en Postgres, no en un proyecto de Supabase.

![Ana pide el pedido 1002, que es de Bety. Sin revisar de quién es, la app se lo muestra; al revisarlo, contesta 404, no encontrado.](/blog/idor-que-es/pedido-de-otra-persona.svg)

## El ejemplo: el pedido de otra clienta

Ana entra a su cuenta y abre su pedido:

```
https://tienda.example/pedidos/1001
```

Cambia el 1001 por 1002 y aparece el pedido de Bety, con lo que compró y cuánto pagó. Ana no adivinó una contraseña: tiene una cuenta normal. La app revisó que hubiera iniciado sesión, pero no que el pedido fuera suyo.

## Cómo revisarlo en tu propia app con dos cuentas

Hazlo solo en un sistema tuyo o con permiso por escrito de su dueño. De preferencia, en tu copia de pruebas y con datos inventados.

1. Crea dos cuentas normales que no deban ver lo de la otra, Ana y Bety, y un pedido en cada una. Si tus clientes son empresas con varios usuarios, que cada cuenta sea de una empresa distinta.
2. Entra como Bety, abre su pedido y copia la dirección de la barra del navegador.
3. Entra como Ana en otro navegador y abre esa dirección.
4. Lo correcto es no ver nada de Bety: un «No encontrado» o una lista vacía. Si ves su pedido, hay IDOR.
5. Repite con las pantallas de editar y de descargar: ábrelas como Bety, copia la dirección y ábrela como Ana. Haz lo mismo con facturas, archivos y domicilios.

**Si no viste nada de Bety, vas bien, pero falta la otra mitad.** La pantalla puede esconder un dato que el servidor sí entrega, y eso no se ve desde el navegador. Mándale esta nota a quien programa tu app y pídele que haga la misma prueba por dentro, también con borrar. Pídesela igual si la dirección no cambia al abrir un pedido.

## Qué hacer si encuentras la falla

1. Guarda la dirección que abriste, con qué cuenta entraste y a qué hora.
2. Mándaselo con esta nota a quien programa tu app. El código de abajo es para esa persona.
3. Pídele dos cosas: que la cierre y que busque en los registros del servidor si alguien ya la usó.
4. Cuando te diga que quedó, repite la prueba con las dos cuentas.

En nuestro ejemplo, el arreglo es una sola condición. Lo que toma tiempo es revisar cada pantalla que muestre datos de alguien. Si una persona ajena ya vio datos de tus clientes, pregúntale a un abogado a quién hay que avisar y cuándo.

## Node: el código que falla y el corregido

Desde aquí la nota es para quien programa. Si no eres tú, sáltate hasta «¿Basta con usar números difíciles de adivinar?».

El que falla busca el pedido por número y nada más:

```js
app.get('/pedidos/:id', (req, res) => {
  const pedido = pedidos.find((p) => p.id === Number(req.params.id));
  if (!pedido) return res.status(404).json({ error: 'No encontrado' });
  res.json(pedido);
});
```

El corregido pide dos cosas a la vez: que el número exista y que el pedido sea de quien inició sesión.

```js
app.get('/pedidos/:id', (req, res) => {
  const pedido = pedidos.find(
    (p) => p.id === Number(req.params.id) && p.clienteId === req.usuario.id,
  );
  if (!pedido) return res.status(404).json({ error: 'No encontrado' });
  res.json(pedido);
});
```

`req.usuario` sale de la sesión que tu servidor ya comprobó, nunca de un dato que mande el navegador. Con una base de datos es la misma idea: `where id = $1 and cliente_id = $2`. Pon ese filtro también al editar y al borrar; si no cambió ningún renglón, contesta 404. Y si varias personas de una empresa comparten los pedidos, compara la empresa de quien entró en vez de la persona.

Esto contestó cada versión cuando Ana pidió los dos pedidos (Node 26, Express 5):

| Ana pide | Versión que falla | Versión corregida |
|---|---|---|
| Su pedido, 1001 | 200, lo ve | 200, lo ve |
| El de Bety, 1002 | 200, lo ve | 404, no encontrado |

Contestamos 404, «no existe», y no 403, «no tienes permiso», para no confirmar que ese pedido existe.

Haz la misma prueba contra tu API, con la sesión o el token de Ana y el número de Bety. Puede que la pantalla esconda el dato y la API lo entregue. En las API, esta falla se llama [BOLA](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/), *broken object level authorization*.

## Supabase y Postgres: una regla por renglón

En Supabase el navegador puede consultar la tabla directo, así que la revisión va dentro de la base. Se llama *row level security* (RLS): una regla que decide qué renglones ve cada quien.

En estos ejemplos, `cliente_id` es de tipo `uuid` y guarda el id de la persona en `auth.users`. Una regla que parece suficiente y no lo es:

```sql
alter table public.pedidos enable row level security;

create policy "con sesión" on public.pedidos
  for select to authenticated
  using (true);
```

RLS está encendido, pero `using (true)` deja pasar a cualquiera que inició sesión. En nuestra prueba, Ana vio los dos pedidos. La corregida compara al dueño del renglón con quien entró:

```sql
drop policy "con sesión" on public.pedidos;

create policy "cada quien ve lo suyo" on public.pedidos
  for select to authenticated
  using ( (select auth.uid()) = cliente_id );
```

| Entra | Con `using (true)` | Con la regla corregida |
|---|---|---|
| Ana | 1001 y 1002 | 1001 |
| Bety | 1001 y 1002 | 1002 |

Lo probamos en Postgres 16.6 con una función `auth.uid()` equivalente a la de Supabase, no en un proyecto de Supabase. Ahí, cuando Ana pide el pedido de Bety, la consulta no marca error: regresa cero renglones.

Esa regla solo cubre leer. Para crear y editar hace falta `with check`, que revisa cómo queda el renglón:

```sql
create policy "crea solo lo suyo" on public.pedidos
  for insert to authenticated
  with check ( (select auth.uid()) = cliente_id );

create policy "edita solo lo suyo" on public.pedidos
  for update to authenticated
  using ( (select auth.uid()) = cliente_id )
  with check ( (select auth.uid()) = cliente_id );
```

Con ellas, Ana no pudo crear un pedido a nombre de Bety ni pasarle el suyo: Postgres contestó `new row violates row-level security policy`. Borrar lleva su propia regla, `for delete`.

Tres cosas que conviene saber:

- **Las reglas se suman.** Si queda una vieja con `using (true)`, Ana vuelve a ver todo; lo comprobamos. Lista las que tienes con `select policyname, cmd, qual, with_check from pg_policies where tablename = 'pedidos';`. Un `true` en cualquiera de las dos últimas columnas deja pasar a cualquiera que entre en esa regla.
- **La llave `service_role` se salta estas reglas**, según la [documentación de Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security). Si tu servidor en Node la usa, filtra por dueño en el código, como en el ejemplo de arriba. Nunca la pongas en el navegador.
- **Una tabla nueva sin RLS** queda abierta a quien tenga permiso sobre ella.

### Postgres sin Supabase

Ahí no existe `auth.uid()`: tu servidor le dice a la base quién entró, dentro de cada transacción.

```sql
create policy "cada quien ve lo suyo" on pedidos
  for select to app
  using ( cliente_id = nullif(current_setting('app.usuario', true), '')::uuid );

begin;
select set_config('app.usuario', $1, true);  -- $1: el id que sale de la sesión
select id, articulo from pedidos;
commit;
```

`app` es el usuario de Postgres con que se conecta tu servidor, y no debe ser el dueño de la tabla. En nuestra prueba, `app` vio solo el pedido de Ana y, sin decirle quién entró, ninguno. El dueño de la tabla vio los dos: a él las reglas no le aplican, salvo que actives `force row level security`.

## Una prueba automática para que no regrese

La falla puede volver con cualquier cambio. Esta prueba entra como Ana, pide el pedido de Bety y exige un 404:

```js
import test from 'node:test';
import assert from 'node:assert/strict';

const pedir = (id, usuario) =>
  fetch(`${base()}/pedidos/${id}`, { headers: { 'x-usuario-de-prueba': usuario } });

test('Ana ve su propio pedido', async () => {
  assert.equal((await pedir(1001, 'ana')).status, 200);
});

test('Ana no ve el pedido de Bety', async () => {
  assert.equal((await pedir(1002, 'ana')).status, 404);
});
```

`base()` es la dirección de tu servidor de prueba. El encabezado `x-usuario-de-prueba` es nuestro atajo para decir quién entró: cámbialo por la sesión o el token de cada cuenta, y nunca lo dejes en tu app real. Contra el código que falla, la segunda prueba marca `200 !== 404`. Contra el corregido, pasan las dos. Escribe una igual por cada ruta que reciba un identificador.

## ¿Basta con usar números difíciles de adivinar?

No. Cambiar 1002 por un identificador largo y al azar, de los que se llaman UUID, hace más difícil adivinarlo, pero la app sigue sin revisar de quién es. Basta con que la dirección se comparta o quede en un historial. Úsalo si quieres, además de la revisión, no en su lugar.

## Qué dice OWASP en 2025

OWASP es una organización que publica guías gratuitas de seguridad para programas, entre ellas una lista con los diez riesgos principales de las aplicaciones web. En la de 2025, el [control de acceso roto](https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/) sigue en primer lugar. Ahí entra IDOR: ver o editar la cuenta de otra persona con solo dar su identificador. Recomienda que la app niegue el acceso mientras una regla no lo permita, que revise al dueño de cada registro y que lo pongas en tus pruebas.

## Preguntas frecuentes

**¿IDOR y control de acceso roto son lo mismo?** IDOR es un tipo de control de acceso roto. El control de acceso roto incluye otras fallas, como que una cuenta normal abra la página del administrador.

**¿Un escaneo automático encuentra un IDOR?** No siempre. El programa ve que la página contestó bien, pero no sabe que ese pedido era de otra persona. Por eso se prueba con dos cuentas.

**¿Un IDOR es grave?** Depende de lo que deje ver o cambiar. Si muestra datos de clientes y es fácil de repetir, suele ir entre las primeras fallas por cerrar.

## Qué sigue

Empieza hoy: dos cuentas y la pantalla donde se ven los datos de tus clientes. Si quieres ver cómo se reporta esta falla, con su gravedad y su arreglo, mira el [ejemplo de reporte de pentesting](/ejemplo-reporte-pentest). Y si un cliente te pide que alguien más pruebe toda tu app, aquí está [qué es un pentest y cómo se hace](/pentesting).

---
title: Suplantación de correo: cómo evitarla
description: DMARC frena que usen tu dominio exacto, no los dominios parecidos. Pasos en Google Workspace y Microsoft 365 y datos de 596 negocios hispanos en EE. UU.
date: 2026-11-30
updated: 2026-11-30
tags: suplantacion de correo, spoofing, dominio parecido, facturas falsas, dmarc, negocios latinos estados unidos
image: /blog/suplantacion-correo-dominios-parecidos/parecidos-vs-dmarc.svg
imageAlt: Dominios parecidos y DMARC en 596 dominios de miembros de cámaras hispanas de EE. UU.
lang: es
alternate: how-to-stop-email-spoofing-lookalike-domains
---

# Suplantación de correo: DMARC para tu dominio y una regla de pago para los dominios parecidos

**Respuesta corta:** la «suplantación de correo» (*spoofing*) son dos ataques distintos y cada uno se frena diferente. **(1) Alguien manda correo con tu dominio exacto** (`cobranza@tuempresa.com`): lo frenas con SPF, DKIM y **DMARC en `p=reject`**, para que los servidores que lo reciben tiren el falso. **(2) Alguien registra un dominio que se parece al tuyo** (`tuernpresa.com`, `tuempresa.net`) y escribe desde ahí: DMARC **no puede** frenarlo, porque ese dominio no es tuyo y pasa sus propias revisiones. Lo frenas con los ajustes de dominios parecidos de tu proveedor de correo, la etiqueta «Externo» en el correo de fuera y una regla en cuentas por pagar: **ningún cambio de cuenta bancaria se acepta por correo; se confirma por teléfono a un número que ya tenías.**

## 1. Los dos tipos de suplantación

| | Tu dominio exacto | Dominio parecido (*typosquatting*) |
|---|---|---|
| Lo que ve la víctima | `ana@tuempresa.com` | `ana@tuernpresa.com` o `ana@tuempresa.net` |
| ¿Lo frena SPF/DKIM/DMARC en tu dominio? | **Sí**, con `p=quarantine` o `p=reject` | **No**: el estafador controla ese dominio y puede pasar SPF, DKIM y DMARC |
| Quién lo arregla | Tú (registros DNS) | Tú (ajustes de correo + regla de pago) y los filtros de tus clientes |
| Costo | USD 0, una hora y unas semanas de observación | USD 0 en ajustes; ~USD 10–20 al año por cada variante que decidas comprar |

DMARC (RFC 7489) revisa que el dominio del **De:** coincida con SPF o DKIM. Protege un nombre de dominio exacto. Por eso un negocio puede hacer todo bien en su dominio y aun así perder un pago contra `tuempresa-facturacion.com`.

## 2. Dato propio: los parecidos ya están registrados y la mayoría ni se enteraría

El **30 de noviembre de 2026** tomamos los **596 dominios con correo** de miembros de dos cámaras de comercio hispanas de EE. UU. (Fort Worth Hispanic Chamber, Texas, y Statewide Hispanic Chamber of Commerce of New Jersey; sin gobierno, educación ni bancos; [método en nuestra guía WISP](/blog/plan-wisp-irs-ftc-safeguards-preparadores-impuestos)) y generamos **25,499 variantes parecidas**: otra terminación (.com/.net/.org/.co/.us), una letra de menos, una letra doble, dos letras volteadas y cambios visuales (`rn`↔`m`, `l`↔`1`, `o`↔`0`, `vv`↔`w`). De cada una preguntamos **solo al DNS público** si existe y comparamos sus servidores de nombres, de correo e IP con los del original. Nunca visitamos esos sitios.

![Dominios parecidos y DMARC en 596 dominios de miembros de cámaras hispanas de EE. UU.](/blog/suplantacion-correo-dominios-parecidos/parecidos-vs-dmarc.svg)

| Señal (596 dominios) | Dominios | % |
|---|---|---|
| Al menos una variante parecida ya registrada | 403 | **67.6 %** |
| Un **typo de una letra** de otro dueño aparente **con servidores que reciben correo** | 219 | **36.7 %** |
| Un parecido estacionado o en venta | 164 | 27.5 % |
| El negocio registró un parecido por su cuenta (mismo DNS o registrador de protección de marca) | 108 | 18.1 % |
| Su dominio aplica DMARC (`quarantine` o `reject`) | 217 | 36.4 % |
| Su dominio **recibe reportes DMARC** (`rua=`) | 282 | 47.3 % |
| DMARC en `p=none` **y** sin reportes: un registro que no hace nada | 115 | 19.3 % |
| Un parecido que recibe correo **y** su propio dominio todavía suplantable | 145 | 24.3 % |

Por giro (grupos de 25 o más), el typo de una letra que recibe correo fue más común en **finanzas y seguros (46.4 % de 84)**, **inmobiliarias (46.2 % de 26)** y **contratistas de construcción (44.9 % de 69)**: los mismos giros que mueven dinero por *wire* y ACH.

**Léelo con cuidado.** «Otro dueño aparente» quiere decir otro DNS, no «delincuente». En una revisión a mano de 16 casos al azar, más o menos un tercio parecían typos hechos a propósito de una marca (una letra doble o una `l` cambiada por `1` con buzón de Google o Microsoft funcionando); el resto eran negocios distintos con nombre parecido o, quizá, el mismo dueño con otro proveedor de DNS. El punto no es que el 36.7 % esté bajo ataque hoy. El punto es que **un dominio a una letra del tuyo, capaz de mandar y recibir correo, casi siempre ya existe**, y un estafador compra otro en minutos.

Dos lecciones para el dueño:

- **No se resuelve comprando.** En promedio cada dominio tiene 43 variantes a un paso, y 2,055 de las 25,499 ya estaban tomadas. Compra las 3–5 que importan (tu nombre en .com y .net, el typo más obvio) y protege el resto con proceso.
- **Más de la mitad (52.7 %) no recibe ningún reporte DMARC.** Si hoy alguien manda correo a su nombre, nadie en la empresa se entera. `rua=` no cuesta nada.

## 3. Frena la suplantación de tu dominio exacto en cuatro pasos

1. **Arregla SPF.** Un solo registro `v=spf1`, con menos de 10 consultas DNS, que termine en `~all` o `-all` y liste todo lo que manda correo a tu nombre (Google, Microsoft, tu sistema de facturas o de boletines). Revísalo gratis con nuestro [verificador de registro SPF](/verificador-registro-spf).
2. **Activa DKIM** en tu proveedor. Google Workspace no firma con tu dominio hasta que un administrador genera la llave (Consola → Apps → Gmail → Autenticar correo). En Microsoft 365 se activa en el portal de Defender, en autenticación de correo → DKIM.
3. **Publica DMARC con reportes** primero: `v=DMARC1; p=none; rua=mailto:dmarc@tuempresa.com`. Lee los reportes dos semanas para encontrar cualquier remitente legítimo que se te haya olvidado.
4. **Pasa a política aplicada:** `p=quarantine` (los falsos van a spam) y luego `p=reject` (los falsos se rechazan). **¿Quarantine o reject?** Quarantine es el paso intermedio seguro; reject es la meta, porque una factura falsa en spam todavía se puede abrir y pagar. Agrega `sp=reject` para cubrir también los subdominios.

**Los dominios que tienes pero desde los que no mandas correo** (nombres viejos, los parecidos que compraste) se pueden suplantar si no lo declaras. Publica `v=spf1 -all`, `v=DMARC1; p=reject;` y un MX nulo (`MX 0 .`, RFC 7505). Nuestro [verificador DMARC y SPF](/verificador-dmarc-spf) gratuito lo lee todo en unos dos segundos.

## 4. Frena los dominios parecidos: lo que DMARC no hace

**Google Workspace** (Consola → Apps → Google Workspace → Gmail → Seguridad → Suplantación de identidad y autenticación):

- **Protección contra la suplantación de dominio basada en nombres de dominio similares** (en la consola en inglés: *Protect against domain spoofing based on similar domain names*): pon la acción en *Mover a spam* o *Cuarentena*. La opción por defecto solo muestra un aviso, y la gente le da clic de todos modos.
- **Protección contra la suplantación de nombres de empleados**: atrapa `"María López" <maria.lopez.oficina@gmail.com>`.
- **Protección contra correos entrantes que suplantan tu dominio** y **contra cualquier correo no autenticado**.

**Microsoft 365:**

- Enciende la etiqueta nativa **Externo** de Outlook con `Set-ExternalInOutlook -Enabled $true` (PowerShell de Exchange Online). Así, el correo de «cambiamos de banco» desde un dominio parecido aparece como externo aunque el nombre se vea bien.
- En **Defender para Office 365** (incluido en Microsoft 365 Business Premium), abre la directiva contra *phishing* y activa la **protección contra suplantación** de tu dominio y de las personas que aprueban pagos, además de la **inteligencia de buzones**.

**Para todos:**

- **Vigila los parecidos nuevos.** Los registros de transparencia de certificados son públicos: buscar tu nombre en `crt.sh` muestra los certificados HTTPS nuevos de dominios que lo contienen, casi siempre días antes de una campaña.
- **Reporta y da de baja.** Presenta un reporte de abuso al registrador del parecido (su nombre sale en el WHOIS/RDAP público). Si usa tu marca de mala fe, la vía formal es la UDRP de ICANN.
- **Avisa por escrito a tus clientes** que tus datos bancarios nunca cambian por correo. Ponlo en cada factura y en tu firma.

## 5. «Están mandando correos a mi nombre»: qué hacer hoy

1. Abre los encabezados del correo falso y busca `Authentication-Results`: `spf=fail` / `dmarc=fail` con tu dominio en De: es suplantación de tu dominio exacto (ve al punto 3); `dmarc=pass` de un dominio que no es tuyo es un parecido (ve al punto 4).
2. Si ya publicas `rua=`, los reportes DMARC dicen desde qué IP están usando tu dominio.
3. Avisa a los clientes y proveedores que pudieron recibirlo, por teléfono o desde un hilo conocido, nunca contestando al falso.
4. Si ya salió dinero, llama **de inmediato** a tu banco para pedir la devolución (*recall*) y presenta la denuncia en **ic3.gov**. En 2025 el equipo de recuperación del FBI congeló el 58 % del dinero en los casos que atendió: la rapidez lo decide. La guía completa está en [fraude ACH y wire: facturas y W-9 falsos](/blog/fraude-ach-wire-facturas-falsas-contratistas).

## 6. La regla que gana a los dos ataques

Una **factura falsa** o un «cambiamos de banco» solo cuesta dinero si alguien lo paga. Escríbelo y hazlo regla en cuentas por pagar: **toda cuenta bancaria nueva o cambiada se confirma por teléfono a un número de tus registros, nunca al del correo; aprueban dos personas; el primer pago a una cuenta nueva espera 24 horas.** Funciona igual si el correo salió de tu dominio exacto, de un parecido o de un buzón real hackeado.

¿Lo quieres hecho para tu dominio? El [Kit anti-desvío de pagos](/kit-anti-desvio-pagos) (USD 199, una vez) trae los registros SPF, DKIM y DMARC exactos para tu proveedor de correo, el plan con fechas hasta `p=reject` y este protocolo de llamada en español e inglés. Por sí solo no frena los dominios parecidos: esa parte son los ajustes de arriba y la regla de llamada.

## 7. Método y límites

- **Muestra:** 596 dominios de miembros con registros MX de los directorios públicos ChamberMaster de FWHCC (TX) y SHCCNJ (NJ), la misma muestra del [informe digital de negocios hispanos 2026](/blog/informe-negocios-hispanos-estados-unidos-2026). Entre los miembros hay algunos patrocinadores corporativos grandes; los miembros de una cámara con sitio web no son una muestra al azar de todos los negocios hispanos de EE. UU.
- **Qué hicimos:** solo consultas DNS-over-HTTPS (NS, MX, A) sobre 25,499 variantes generadas, unos 61 segundos; DMARC tomado de la medición DNS de la misma muestra. Las variantes que no respondieron limpio (111) no cuentan. A los nombres de menos de 5 letras solo se les cambió la terminación.
- **Clasificación del dueño:** «propio» = comparte servidores de nombres, de correo o IP con el original, o está en un registrador de protección de marca; «estacionado» = servidores de estacionamiento o venta. El mismo dueño con otro DNS cuenta como «otro dueño aparente», así que 36.7 % es un techo para los parecidos hostiles.
- **Qué publicamos:** solo agregados; no se nombra a ningún negocio ni a ningún parecido.
- Omona hace revisiones **solo defensivas** con autorización por escrito del dueño del sistema; no hace pruebas de penetración.

**Fuentes:** RFC 7489 (DMARC), RFC 7208 (SPF), RFC 7505 (MX nulo); Ayuda de Google Workspace, *Protección avanzada contra phishing y software malicioso*; Microsoft Learn, *Set-ExternalInOutlook* y directivas contra *phishing* de Defender para Office 365; FBI IC3, *2025 Internet Crime Report* (abril de 2026); medición propia de Omona del 30-nov-2026.

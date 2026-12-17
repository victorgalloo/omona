---
title: Negocios hispanos en EE. UU.: informe 2026
description: Datos de negocios hispanos en EE. UU.: correo suplantable, seguridad web, respuesta rápida, sitio bilingüe y búsqueda con IA. 0 de 534 cumple los 5.
date: 2026-11-29
updated: 2026-11-29
tags: negocios hispanos en estados unidos, empresas hispanas en estados unidos, estadisticas ciberseguridad pequeñas empresas, dmarc, velocidad de respuesta, busqueda con ia
image: /blog/informe-negocios-hispanos-estados-unidos-2026/cinco-basicos.svg
imageAlt: Porcentaje de 534 negocios hispanos de cámaras de comercio en EE. UU. que cumple cada uno de 5 básicos digitales; ninguno cumple los cinco
alternate: hispanic-owned-business-digital-report-2026
dataset: /datos/hispanic-business-digital-report-2026.csv
cobertura: United States
---

# Negocios hispanos en Estados Unidos: informe digital 2026 (correo, sitio web, respuesta rápida y búsqueda con IA)

**Respuesta corta:** leímos, de forma pasiva y con 0 tokens de LLM, los registros públicos de correo y las portadas de los negocios miembros de dos cámaras de comercio hispanas de Estados Unidos, y revisamos cinco básicos digitales que un cliente, una aseguradora o un asistente de IA ven desde fuera. De los **534 negocios** que pudimos medir en los cinco, **ninguno cumple los cinco**, solo **16 (3.0 %) cumplen cuatro** y **120 (22.5 %) no cumplen ninguno**. El básico más débil es el más cercano a la venta: solo el **10.9 %** ofrece en su portada un canal de texto inmediato (chat, SMS o WhatsApp). La brecha más cara es el correo: **el 62.7 % de 604 dominios se puede suplantar**, y por ahí llegan a tus clientes las facturas falsas y los «cambios» de cuenta bancaria.

Esta página junta los cinco estudios en un solo lugar, con las cifras, el método y un CSV descargable con los agregados. Puedes citarla con un enlace a esta página.

![Porcentaje de 534 negocios hispanos de cámaras de comercio en EE. UU. que cumple cada uno de 5 básicos digitales; ninguno cumple los cinco](/blog/informe-negocios-hispanos-estados-unidos-2026/cinco-basicos.svg)

## Hallazgos principales

1. **0 de 534** negocios miembros de cámaras hispanas cumple los cinco básicos digitales; en promedio cumplen **1.4**.
2. **El 62.7 % de 604 dominios de correo es suplantable** (28.3 % sin registro DMARC, 34.4 % con `p=none`); solo el **18.9 %** rechaza el correo falsificado.
3. En **Google Workspace, el 84.9 %** de los dominios es suplantable, contra **48.4 % en Microsoft 365** y **25.0 % detrás de una pasarela de filtrado**.
4. La mediana de los sitios saca **45/100** en cabeceras de seguridad; el **45.9 %** saca F y solo el **0.9 %** tiene una Content-Security-Policy que de verdad limita scripts.
5. Solo el **17.3 % de 595** pasa las seis señales que revisa el escaneo externo de una aseguradora antes de leer tu solicitud de seguro cibernético.
6. Solo el **11.3 % de 593** portadas ofrece un canal de texto inmediato; el **35.4 %** depende del teléfono como único canal rápido y el **25.6 %** no muestra ningún canal de contacto.
7. Solo el **25.5 %** de las portadas es bilingüe de forma estructural y el **3.5 %** es bilingüe e inmediato a la vez.
8. El **83.3 % de 558** portadas no da ninguna fuente pública de precio: el hueco que un agente de IA llena inventando una cifra si no tiene un candado en código.
9. La mediana de las portadas saca **78/100** en nuestro verificador de visibilidad en IA; el **44 %** tiene una meta description útil y el **28 %** publica un `/llms.txt` válido.

## Los cinco básicos, negocio por negocio

Cruzamos las mediciones por dominio y nos quedamos con los **534 negocios** que aparecen en todas (miembros con registros de correo, portada activa que se pudo calificar y texto legible).

| Básico | Qué cuenta como cumplido | Cumplen (de 534) |
|---|---|---|
| 1. Correo no suplantable | SPF válido (un registro, `-all` o `~all`) **y** DMARC `p=quarantine` o `p=reject` | 181 · **33.9 %** |
| 2. Cabeceras de seguridad del sitio | Letra **C o mejor** (60/100 o más) en nuestro [verificador de cabeceras](/verificador-cabeceras-seguridad) | 132 · **24.7 %** |
| 3. Canal de texto inmediato | Chat, enlace `sms:` o enlace de WhatsApp en la portada | 58 · **10.9 %** |
| 4. Sitio bilingüe | `hreflang` es + en, selector de idioma, plugin de traducción o texto mixto español/inglés | 133 · **24.9 %** |
| 5. Listo para la búsqueda con IA | **80/100 o más** en nuestro [verificador de visibilidad en IA](/verificador-visibilidad-ia) | 246 · **46.1 %** |

| Básicos cumplidos | Negocios | Porcentaje |
|---|---|---|
| 5 de 5 | 0 | **0.0 %** |
| 4 de 5 | 16 | 3.0 % |
| 3 de 5 | 78 | 14.6 % |
| 2 de 5 | 132 | 24.7 % |
| 1 de 5 | 188 | 35.2 % |
| Ninguno | 120 | **22.5 %** |

Dos pares pesan más. **Correo + sitio** juntos (lo que evita que alguien se haga pasar por ti): **67 negocios, 12.5 %**. **Inmediato + bilingüe** juntos (lo que le contesta a un cliente que escribe en español a las 9 p. m.): **19 negocios, 3.6 %**.

## 1. Correo: quién puede mandar facturas a tu nombre

El **2025 Internet Crime Report** del FBI (IC3) contó **24,768 denuncias de Business Email Compromise** y **$3,046,598,558 USD** en pérdidas ajustadas. Un dominio suplantable es la entrada más barata: una factura falsa «de» tu empresa, con otra cuenta bancaria, llega al buzón de tu cliente.

| Señal de correo (604 dominios con MX) | Porcentaje |
|---|---|
| Suplantable (sin DMARC o `p=none`) | **62.7 %** |
| Sin registro DMARC | 28.3 % |
| DMARC `p=reject` | 18.9 % |
| MTA-STS publicado | 1.7 % |
| Suplantable en Google Workspace (n=159) | **84.9 %** |
| Suplantable en Microsoft 365 (n=225) | 48.4 % |
| Suplantable detrás de pasarela de filtrado (n=72) | 25.0 % |

A fondo: [fraude ACH y wire con facturas falsas](/blog/fraude-ach-wire-facturas-falsas-contratistas). Prueba gratis: [verificador de DMARC y SPF](/verificador-dmarc-spf).

## 2. Sitio web: lo que ven un navegador y una aseguradora

| Señal del sitio (586 portadas calificables) | Porcentaje |
|---|---|
| Mediana de cabeceras de seguridad | **45/100** |
| Letra A / B / C / D / F | 2.7 % / 3.9 % / 17.7 % / 29.7 % / **45.9 %** |
| Content-Security-Policy que limita scripts | **0.9 %** |
| Sin HSTS o con menos de 6 meses | 44.0 % |
| Pasa las 6 señales del escaneo de aseguradora (n=595) | **17.3 %** |

A fondo: [seguro cibernético para pequeñas empresas](/blog/seguro-cibernetico-pequenas-empresas). Prueba gratis: [verificador de cabeceras de seguridad](/verificador-cabeceras-seguridad).

## 3. Respuesta rápida: quién contesta primero y en qué idioma

| Señal de la portada (593 portadas activas) | Porcentaje |
|---|---|
| Canal de texto inmediato (chat, SMS o WhatsApp) | **11.3 %** |
| El teléfono es el único canal rápido | 35.4 % |
| Sin canal de contacto visible | 25.6 % |
| Enlace para agendar en línea | 4.7 % |
| Bilingüe estructural | 25.5 % |
| Bilingüe **e** inmediato | **3.5 %** |

A fondo: [recepcionista bilingüe con IA](/blog/recepcionista-bilingue-ia-negocios-latinos). Prueba gratis: [verificador de embudo bilingüe](/verificador-embudo-bilingue).

## 4. Precios y traspaso: lo que un agente de IA tendría que inventar

El **83.3 % de 558** portadas no publica precio ni liga a una página de precios; el **16.8 %** dice que cotiza caso por caso y solo el **1.8 %** promete que le contestará una persona. Ese es el contexto en el que un asistente de IA cae en la tentación de inventar un precio. A fondo: [traspaso de IA a vendedor humano sin inventar precios](/blog/traspaso-ia-a-vendedor-humano-candados-precios).

## 5. Búsqueda con IA: si ChatGPT, Gemini y Google te pueden leer

| Señal de visibilidad en IA (595 portadas) | Porcentaje |
|---|---|
| Mediana del verificador de visibilidad en IA | **78/100** |
| Meta description de 70 a 160 caracteres | 44 % |
| Exactamente un H1 | 54 % |
| Datos estructurados JSON-LD válidos | 68 % |
| `/llms.txt` válido | 28 % |
| `robots.txt` bloquea a GPTBot | 4.4 % |

A fondo: [SEO para negocios hispanos: lo que cita ChatGPT](/blog/seo-negocios-hispanos-que-cita-chatgpt). Prueba gratis: [verificador de visibilidad en IA](/verificador-visibilidad-ia).

## Por giro

Giros con al menos 18 negocios en cada medición. Cada celda tiene su propia base (la n está en el CSV).

| Giro | Correo suplantable | 6 señales de aseguradora | Texto inmediato | Sitio bilingüe | Sin precio público |
|---|---|---|---|---|---|
| Construcción y contratistas | 68.1 % | **8.7 %** | 16.0 % | 12.0 % | **90.1 %** |
| Finanzas y seguros | **45.1 %** | **34.1 %** | 13.6 % | 27.3 % | 78.0 % |
| Salud | 58.1 % | 6.9 % | 12.9 % | **41.9 %** | 79.3 % |
| Legal | 75.0 % | 5.0 % | 10.5 % | 36.8 % | 88.9 % |
| Bienes raíces | 65.4 % | 19.2 % | 16.0 % | 16.0 % | 82.6 % |
| Restaurantes y alimentos | **80.8 %** | 15.4 % | 10.3 % | 24.1 % | 48.0 % |
| Servicios profesionales | 59.0 % | 18.3 % | 12.5 % | 25.0 % | 87.1 % |

Léelo como lista de pendientes: los **restaurantes** publican menú y precios pero dejan su correo abierto a la falsificación; **salud** es el giro más bilingüe y de los menos preparados para el escaneo de una aseguradora; **construcción** cotiza a mano y casi nunca publica precio, así que un agente de IA ahí necesita un candado de precios antes de contestarle a nadie.

## Qué arreglar primero (en este orden, todo gratis)

1. **Publica hoy DMARC en `p=none` con reportes y pásalo a `p=quarantine` en dos semanas.** Protege a tus clientes de facturas a tu nombre. [Revisa tu dominio](/verificador-dmarc-spf).
2. **Agrega un canal de texto inmediato que conteste en español y en inglés.** Para empezar basta un enlace de WhatsApp o SMS con mensaje precargado. [Mide tu sitio](/verificador-embudo-bilingue).
3. **Activa HSTS y las cuatro cabeceras de una línea** (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`). [Llévatelas listas para pegar](/verificador-cabeceras-seguridad).
4. **Dale a los asistentes de IA algo que leer:** un H1, una meta description real, JSON-LD y un `/llms.txt`. [Califica tu portada](/verificador-visibilidad-ia).

## Método y límites

- **Muestra:** miembros con sitio web en los directorios públicos ChamberMaster de la **Fort Worth Hispanic Chamber of Commerce (TX)** y la **Statewide Hispanic Chamber of Commerce of New Jersey**; sin fichas de gobierno ni educación; 0 `.edu`. No es una muestra aleatoria de todos los negocios hispanos de EE. UU.: los miembros de una cámara pueden ser distintos de los negocios que no pertenecen a ninguna.
- **Lecturas:** DNS sobre HTTPS (MX, SPF, `_dmarc`, DKIM en selectores por defecto, `_mta-sts`) y como máximo cuatro GET pasivos por sitio (portada por HTTPS y HTTP, `robots.txt`, `llms.txt`, `sitemap.xml`), del 26 al 28 de noviembre de 2026. Sin enviar formularios, sin abrir chats, sin iniciar sesión, sin escanear nada más allá de lo que carga un navegador.
- **Pisos, no techos:** los chats que se inyectan tarde por JavaScript y el DKIM en selectores propios no se ven en estas lecturas, así que las cifras de canal inmediato y DKIM son mínimos. Los sitios detrás de un reto anti-bot no se calificaron.
- **Privacidad:** publicamos solo agregados. Ningún negocio aparece con nombre aquí ni en el CSV.
- **Costo:** 0 tokens de LLM; el informe cruzado relee las mediciones guardadas sin tráfico nuevo.

## Cómo citar este informe

> Omona (2026). *Negocios hispanos en Estados Unidos: informe digital 2026.* Medición pasiva de negocios miembros de cámaras de comercio hispanas en EE. UU., 26 al 28 de noviembre de 2026. https://omona.tech/blog/informe-negocios-hispanos-estados-unidos-2026

Datos agregados (CSV en inglés, 77 filas, sin nombres de negocios): [hispanic-business-digital-report-2026.csv](/datos/hispanic-business-digital-report-2026.csv). Cámaras, periodistas y organizaciones sin fines de lucro que quieran el desglose de sus propios miembros pueden escribir a victor@omona.tech. English version: [Hispanic-owned businesses: 2026 digital report](/blog/hispanic-owned-business-digital-report-2026).

**Fuentes:** FBI IC3, *2025 Internet Crime Report* (abril de 2026); mediciones pasivas propias de Omona del 26, 27 y 28 de noviembre de 2026.

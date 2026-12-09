# Biblioteca de prompts · 1 · Arranque y principiante
Omona · Victor Jiménez Gallo · llena los [corchetes]

### M00 · Reparte tus tareas: script, agente o tú
- Nivel: Arranque
- Para qué sirve: saber qué encargar
- Qué necesitas: Claude
```
Pregúntame, de una en una, 10 tareas que repito cada semana. Clasifícalas: script (se repite igual), agente (pide criterio) o yo (sesión, pago, firma). Dame la tabla y el primer encargo para un agente.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: tabla de tareas y primer encargo
### M01 · Elige tu plan de Claude
- Nivel: Arranque
- Para qué sirve: saber qué plan contratar
- Qué necesitas: BrowserOS
```
Abre claude.com/pricing y la ayuda oficial de límites de uso. Tabla por plan: precio, si incluye Claude Code, límite de 5 horas y semanal, con liga y fecha. Pregúntame cuántas horas al día lo usaría y recomienda uno.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: tabla por plan y recomendación
### M01 · Tu primer encargo a Claude Code sin terminal
- Nivel: Arranque
- Para qué sirve: Claude crea, tú apruebas
- Qué necesitas: plan Pro o mayor
```
Guíame paso a paso para instalar la app de escritorio de Claude Code (página oficial). Luego, en modo Manual, crea la carpeta «mi-primer-agente» con una página que diga «Hola, yo dirijo»; enséñame el cambio antes de aplicarlo y dime cómo abrirla.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: la página y cómo abrirla
### M01 · Instala Claude Code en la terminal
- Nivel: Arranque
- Para qué sirve: instalar sin miedo
- Qué necesitas: plan Pro o mayor
```
Nunca he usado la terminal. Pregúntame mi sistema y dime cómo abrirla. Dame el comando de instalación de code.claude.com/docs/en/setup y explícalo antes de que lo pegue. Compruébalo con «claude --version».
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: instalación comprobada
### M02 · Tu agente lee una página con tu sesión
- Nivel: Arranque
- Para qué sirve: usar tus cuentas a la vista
- Qué necesitas: BrowserOS conectado
```
Usa BrowserOS. En tu propia pestaña entra a [sitio donde ya tengo sesión] y resume [qué quiero saber]. Solo lectura: no publiques ni cambies nada. Fuera mi banco y sitios que prohíben bots (LinkedIn). Si pide acceso, deja la pantalla lista y dime qué botón tocar. Al final cierra solo tu pestaña.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: el resumen y lo que te toca
### M03 · Abre tu GitHub y guarda tu primer proyecto
- Nivel: Arranque
- Para qué sirve: cuenta y repositorio privado
- Qué necesitas: BrowserOS
```
Abre github.com/signup y detente: correo, contraseña y verificación los escribo yo. Cuando te avise, crea el repositorio privado «mis-skills» con un README. Antes de subir algo, revisa que no lleve llaves ni contraseñas. Reporta la liga y mis pendientes.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: liga del repositorio
### M03 · Jala una skill de GitHub sin meter basura
- Nivel: Arranque
- Para qué sirve: instalar una skill ya leída
- Qué necesitas: Claude Code y GitHub
```
Busca en skills.sh y GitHub 3 skills para [tarea]. De cada una: repositorio, licencia, última actualización y su SKILL.md completo: qué comandos corre, qué llaves pide, a dónde manda datos. Recomienda una y espera mi sí. Instala solo esa (con --skill), di dónde quedó y cómo quitarla.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: 3 comparadas, una instalada
### M08 · Imágenes con licencia sin generar nada
- Nivel: Principiante
- Para qué sirve: fotos que sí puedes usar
- Qué necesitas: BrowserOS
```
Abre pexels.com. Primero resume su licencia en 3 renglones (duración, crédito, usos excluidos). Baja UNA foto y confirma que cayó en Descargas. Luego baja 12 de [tema], horizontales, sin logos ni caras reconocibles, y lístalas con su liga.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: licencia y 12 fotos con liga
### M08 · Pide una imagen y que el agente la corrija
- Nivel: Principiante
- Para qué sirve: recibir la versión corregida
- Qué necesitas: generador con créditos
```
Genera en [generador] una imagen de [descripción], [proporción]. Antes dime el costo y espera mi sí. Ábrela y revisa: texto inventado, logos, manos, objetos deformes. Si algo falla, di qué palabra del prompt lo causó, corrige y genera una vez más. Sin caras de personas reales.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: dos versiones y sus defectos
### M09 · Tu perfil de LinkedIn calificado y reescrito
- Nivel: Principiante
- Para qué sirve: nota sobre 100 y textos nuevos
- Qué necesitas: tu perfil en PDF
```
Te paso mi perfil de LinkedIn en PDF; no entres a LinkedIn. Califícalo sobre 100 en 12 criterios (titular, «Acerca de», destacados, portada, foto, experiencia y los que falten), con la razón de cada nota. Reescribe titular (hasta 220 caracteres: a quién ayudo y qué cambia) y «Acerca de» (menos de 1,400). No inventes cifras ni clientes: lo que falte va como «PON AQUÍ TU DATO».
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: nota por criterio y dos textos
### M10 · Tu dominio y tu DNS en orden
- Nivel: Principiante
- Para qué sirve: comparar antes de comprar
- Qué necesitas: BrowserOS
```
Quiero el dominio [nombre]. Sin crear cuentas: disponibilidad y precio de alta y de RENOVACIÓN en Cloudflare Registrar y otro registrador, con liga. Luego abre mi zona DNS en solo lectura, explica cada registro y marca duplicados, DNSSEC apagado y renovación manual. No actives correo ni «registros faltantes» sin mostrarme antes el MX actual.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: precios y tu DNS explicado
### M15 · Cuenta tu mercado antes de vender
- Nivel: Principiante
- Para qué sirve: cuántos clientes posibles hay
- Qué necesitas: BrowserOS
```
Vendo [qué] a [giro] en [ciudad o estado]. Con la API pública de DataMéxico (economia.gob.mx/apidatamexico/tesseract/cubes, cubo inegi_denue) dime cuántos establecimientos hay por tamaño. Usa solo el último corte y suma tú los estratos. Tabla: estrato, cuántos, liga. Separa hecho, inferencia y recomendación. Cierra con una decisión: a qué tamaño le vendo primero y a cuál no. Sin fuente = «sin dato».
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: tabla por tamaño y decisión
### M16 · Conecta OpenSEO a tu agente
- Nivel: Principiante
- Para qué sirve: datos reales de tu sitio
- Qué necesitas: cuenta de OpenSEO
```
Conecta OpenSEO (app.openseo.so/mcp) a este agente y guíame en lo que pida mi clic. Corre whoami y dime correo y saldo. Crea el proyecto de [tu sitio], conecta Search Console y guarda en el contexto qué vendo, a quién y 3 competidores. No uses herramientas que gasten créditos.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: saldo y proyecto creado
### M16 · Qué arreglar primero en tu sitio
- Nivel: Principiante
- Para qué sirve: arreglos claros, sin gastar
- Qué necesitas: OpenSEO conectado
```
Audita [tu sitio] sin gastar créditos: rastreo sin Lighthouse, Search Console de 28 días y cada URL del sitemap (estado, título, descripción, canónica, noindex, enlaces rotos, huérfanas). Dame máximo 3 arreglos por impacto, con la URL exacta y el texto nuevo. No cambies nada sin mi sí.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: 3 arreglos con URL y texto
### M17 · Tu primer informe de anuncios
- Nivel: Principiante
- Para qué sirve: ver el gasto sin resultado
- Qué necesitas: 30 días de gasto en Meta
```
SOLO LECTURA. Ya inicié sesión en el Administrador de anuncios de Meta. Solo puedes tocar «Exportar»: últimos 30 días, por anuncio, en CSV. Si no puedes, pídeme el archivo. Mi resultado de verdad: [mensaje / formulario / venta]. Dime gasto total, gasto sin ningún resultado, las 3 fugas mayores y qué revisarías primero. Cada cifra sale del archivo. Con menos de 10 resultados en un corte, di «muestra chica» y no concluyas.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: gasto, desperdicio y 3 fugas
### M17 · Windsor, Adspirer o AdSpyder
- Nivel: Principiante
- Para qué sirve: cuál lee, cuál actúa, cuál espía
- Qué necesitas: BrowserOS
```
Abre hoy windsor.ai/pricing, adspirer.com/docs/pricing y adspyder.io/pricing. No te registres. Tabla: qué hace, si lee o también cambia mis campañas, plan gratis, precio mensual, cobros extra, con liga y fecha. Mi caso: [plataformas, gasto mensual]. Dime cuál me toca.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: tabla con liga y elección
### M19 · Correos uno a uno: tú envías
- Nivel: Principiante
- Para qué sirve: borradores con tu voz
- Qué necesitas: tu buzón y gente que te conoce
```
Lee mis últimos 30 correos enviados y anota mi saludo, mi despedida y el largo. Para cada persona de [lista de gente que ya me conoce] busca un hecho público de su negocio, con liga. Redacta un borrador de máximo 120 palabras, texto plano, con ese hecho y una sola pregunta. Sin precios ni promesas. Déjalos en Borradores, no envíes nada, y dame la tabla: persona, hecho, liga.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: borradores y tabla de hechos
### M20 · Tus pantallas en un video explicado
- Nivel: Principiante
- Para qué sirve: tu app narrada sin grabarte
- Qué necesitas: navegador, ffmpeg y una voz
```
Haz un video de 3 min que explique [mi app] en [liga]. Solo lectura. 1) Captura 6 pantallas a doble densidad, con los datos de personas sustituidos. 2) Escribe escenas.json (voz, imagen, recuadro a acercar), enséñamelo y espera. 3) Voz por toma con [herramienta de voz]. 4) Monta 1920x1080: cada toma dura lo que su audio y la cámara va al recuadro. 5) Revisa 1 cuadro cada 10 s y corrige.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: guion y video revisado
### M23 · Tu expediente para pedir créditos
- Nivel: Principiante
- Para qué sirve: lo que todo formulario pregunta
- Qué necesitas: tu sitio publicado
```
Lee mi sitio [liga] y arma mi expediente para programas de créditos: qué hacemos en 2 renglones, producto, correo con dominio propio, fecha de constitución, etapa, qué hemos construido con IA. Lo que no encuentres márcalo «FALTA» y pregúntamelo junto al final.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: expediente con sus «FALTA»
### M24 · Elige dónde montar tu proyecto
- Nivel: Principiante
- Para qué sirve: elegir casa y saber su costo
- Qué necesitas: BrowserOS
```
Mi proyecto: [qué es]. Abre hoy los precios de Vercel, Railway, Supabase y Cloudflare y dime cuál conviene, qué incluye gratis, cuándo se pausa y cuánto cuesta con 1,000 usuarios. Con ligas. No crees cuentas.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: comparación con ligas
### M25 · Tu primer modelo abierto en Kaggle
- Nivel: Principiante
- Para qué sirve: una respuesta sin pagar tokens
- Qué necesitas: sesión de Kaggle abierta
```
En kaggle.com/code crea un cuaderno PRIVADO, activa GPU T4 x2, dime la cuota semanal que queda, corre un modelo abierto chico de Hugging Face con [pregunta] y léeme la respuesta del registro. Si pide verificación, detente.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: cuota restante y respuesta
### M27 · Tu revisión de seguridad en 15 minutos
- Nivel: Principiante
- Para qué sirve: qué arreglar primero
- Qué necesitas: un dominio tuyo
```
El dominio [mi dominio] es mío; no revises dominios ajenos. Solo lectura de datos públicos; nada de rutas ocultas, contraseñas, formularios ni puertos. Revisa SPF, DKIM y DMARC, certificado y vencimiento, cabeceras de mi portada (una petición) y si Google marca mi sitio. Ordena: lo que ya me está pasando, luego puertas abiertas, al final higiene. Di qué permite cada falla y cómo se arregla; no afirmes daño sin prueba.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: fallas en orden, con arreglo
### M28 · Elige canal y modelo sin perder tu número
- Nivel: Principiante
- Para qué sirve: saber qué se permite
- Qué necesitas: BrowserOS
```
Abre hoy las condiciones de servicio de WhatsApp, las de su plataforma Business y la página legal de Claude Code. Dime, con cita corta y liga, qué permiten para un bot que contesta a clientes de mi negocio: [giro]. Recomiéndame canal y modelo. No registres nada.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: citas con liga y recomendación
### M28 · Tu base de conocimiento sale de tus chats
- Nivel: Principiante
- Para qué sirve: respuestas reales para tu bot
- Qué necesitas: tus chats exportados
```
Lee los chats exportados en [carpeta]. Saca las 30 preguntas más repetidas con la mejor respuesta real, sin nombres ni teléfonos. Escribe base.md con: pregunta, respuesta corta, y una lista «esto no lo contesta el bot». Marca lo que tenga precio o fecha para que yo lo confirme.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: base.md y qué confirmar
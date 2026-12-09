# Biblioteca de prompts · 2 · Intermedio
Omona · Victor Jiménez Gallo · llena los [corchetes]

### M08 · Un texto largo hecho infografía
- Nivel: Intermedio
- Para qué sirve: de documento a lámina legible
- Qué necesitas: generador con créditos
```
Lee [archivo o liga]. Propón 3 infografías (estructura + estilo) y espera que elija. Cotiza antes de generar. Genera la elegida en [proporción]. Relee cada palabra de la imagen contra mi texto y lista diferencias. No inventes cifras.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: la infografía y sus diferencias
### M08 · Fotos de producto sin estudio
- Nivel: Intermedio
- Para qué sirve: de foto de celular a catálogo
- Qué necesitas: tu foto y un generador
```
Con la foto [archivo]: elige el modo (estudio, en uso, portada), cotiza y espera mi sí. Genera 2 opciones. Compara cada una con el original: nombre, etiqueta, color y forma idénticos. Descarta la que cambie algo.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: la opción fiel a tu producto
### M10 · Que nadie mande correos con tu nombre
- Nivel: Intermedio
- Para qué sirve: SPF, DKIM y DMARC en orden
- Qué necesitas: un dominio tuyo
```
Solo lectura. Consulta en dns.google y cloudflare-dns.com MX, SPF, DKIM y _dmarc de [mi dominio]; si no coinciden, dilo. Mando correo con [proveedores]. Dame los registros exactos que faltan, un solo SPF, y un plan de 30 días de p=none a quarantine a reject con informes rua. Yo pego los registros.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: registros exactos y plan
### M14 · De una corrección a tu primera skill
- Nivel: Intermedio
- Para qué sirve: no repetir lo que corregiste
- Qué necesitas: Claude Code y tu repositorio
```
Encuentra en lo que hicimos hoy el procedimiento que repetí o corregí. Escríbelo en ~/.claude/skills/[nombre]/SKILL.md: descripción «Úsala cuando…» de máximo 60 caracteres, pasos, tropiezos y lo que nunca se hace. Sin llaves ni datos de personas. Pruébala con un caso real, enséñame el resultado y súbela a mi repositorio privado «mis-skills».
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: skill probada y subida
### M15 · Tu lista de prospectos con datos públicos
- Nivel: Intermedio
- Para qué sirve: 20 cuentas con puntaje y evidencia
- Qué necesitas: BrowserOS y tus clientes
```
Descarga del DENUE (inegi.org.mx/app/descarga/?ti=6) el archivo de [sector] y filtra [giro], [municipio], [tamaño]. Quita los que ya están en mi CRM: [tu exportación]. Aplica descalificadores (cliente, competencia, fuera de zona) y déjalos con su razón. Busca en la web UNA señal reciente por cuenta, con liga y fecha. Puntaje 0-100 con desglose; sin evidencia la señal vale 0. Entrega CSV con las 20 mejores. Lo que no encuentres = «no encontrado». No escribas ni llames a nadie.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: CSV de 20 y los descartados
### M16 · Las búsquedas que sí puedes ganar
- Nivel: Intermedio
- Para qué sirve: 5 búsquedas ganables, con tope
- Qué necesitas: OpenSEO con saldo
```
Busca qué puede ganar [tu sitio] en [país e idioma]. Arma UNA tanda de frases en tres voces (al que ya le pasó, el que quiere revisar, el término técnico) y mide todo en una llamada. Tope: [X] dólares; dime el saldo antes y después. Mira el SERP de las 5 mejores: solo vale si el top 10 trae 3 sitios chicos. KD 0 trátalo como «sin dato». Entrega: ganables, grandes que no son mi comprador, en cero.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: tres listas y saldo usado
### M16 · Mide si ChatGPT y Gemini te nombran
- Nivel: Intermedio
- Para qué sirve: en cuántas preguntas sales
- Qué necesitas: OpenSEO con saldo
```
Propón 12 preguntas neutras que mi comprador le haría a ChatGPT sobre [tu giro]. Cotiza una corrida en ChatGPT, Gemini y AI Overview y espera mi sí. Reporta por motor, de la última corrida: me nombra en X de 12, me liga en Y de 12, quién sale en mi lugar y qué páginas citan. No sumes motores ni corridas. Deja el rastreo en pausa.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: por motor: te nombra, te liga
### M16 · Publica la página que la IA sí cita
- Nivel: Intermedio
- Para qué sirve: respuesta directa y dato propio
- Qué necesitas: OpenSEO y acceso a tu sitio
```
Elige UNA pregunta donde la IA cita a otros y no a [tu sitio]. Lee lo que cita. Escribe la página: respuesta en las 2 primeras frases, una tabla, 3 preguntas frecuentes y un dato mío con fuente; si no lo tengo, pídemelo. Publica solo con mi sí. Ya publicada: 3 ligas internas, sitemap, IndexNow y pide indexación en Search Console.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: borrador y página publicada
### M17 · Tus anuncios en Claude, en solo lectura
- Nivel: Intermedio
- Para qué sirve: Claude lee tus datos, sin cambios
- Qué necesitas: Windsor y tus anuncios
```
Guíame, yo doy los clics, para conectar mi cuenta de [Meta / Google] Ads a Claude con Windsor. Reglas: plan gratis; elijo SOLO mi cuenta; las «write actions» se quedan apagadas. Al final corre «lista las fuentes conectadas» y dime qué cuentas ves. Si ves una que no es mía, detente.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: solo tus cuentas conectadas
### M17 · Qué pausar, qué escalar y qué probar
- Nivel: Intermedio
- Para qué sirve: una página con tus cifras
- Qué necesitas: anuncios en solo lectura
```
SOLO LECTURA: no pauses, no crees ni cambies nada; si una herramienta escribe, no la uses.
Negocio: [qué vendo y a quién]. Cuenta: [nombre]. Periodo: últimos 30 días, con fechas. Resultado de verdad: [mensaje / formulario / venta]. Resultados reales del periodo: [número].
Entrega una página:
1. PAUSAR: lo que gastó sin resultado, con la cifra.
2. ESCALAR: lo que trae resultados más baratos y cuánto subirle.
3. PROBAR: 3 creativos nuevos basados en los ganadores.
4. Medición: ¿lo que cuenta la plataforma coincide con mis resultados reales?
Cada renglón lleva la cifra de mi cuenta; sin dato, «supuesto». Menos de 10 resultados = «muestra chica».
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: pausar, escalar, probar, medición
### M17 · ¿Anuncio cansado? Decide con datos
- Nivel: Intermedio
- Para qué sirve: ¿es el anuncio u otra causa?
- Qué necesitas: 30 días de datos del anuncio
```
Anuncio: [nombre]. Datos diarios de 30 días: [archivo o conexión de solo lectura]. Usa mis skills de anuncios, si las tengo.
1. ¿Está cansado o hay otra causa (presupuesto, público agotado, temporada, medición rota)? Veredicto y confianza.
2. Si está cansado: 5 variantes con ángulo distinto, ordenadas.
3. Plan de prueba: presupuesto por variante, días y la regla para apagar o escalar, escrita antes de gastar.
No publiques ni cambies nada.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: veredicto, variantes y plan
### M18 · Tu hoja diaria de LinkedIn: tú das cada clic
- Nivel: Intermedio
- Para qué sirve: prospectar sin automatizar
- Qué necesitas: cuentas y contactos en CSV
```
Prepara mi hoja de hoy; yo envío. Entrada: mis 20 cuentas [CSV] y mis contactos exportados de LinkedIn [CSV]. No entres a LinkedIn ni uses extensiones. Por cuenta: puesto que firma, liga de búsqueda para que yo la abra, contacto mío que pueda presentarme, nota de hasta 200 caracteres que no pide nada y mensaje de hasta 60 palabras para cuando acepte. Máximo 15 por día. Columnas: enviada, aceptó, respondió. Si te aviso que LinkedIn mostró una advertencia, la hoja se detiene 24 horas.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: hoja con ligas, notas y mensajes
### M18 · Una semana de publicaciones con tu voz
- Nivel: Intermedio
- Para qué sirve: 4 piezas y un artículo tuyos
- Qué necesitas: tus notas y artículos
```
Escribe mi semana de LinkedIn con mi material: [notas, apuntes de llamadas, artículos]. 4 publicaciones y 1 artículo de 450-600 palabras. Por pieza: 3 primeras líneas distintas (menos de 140 caracteres, sin saludo ni liga), cuerpo con un hecho mío comprobable y cierre sin «comenta X y te lo mando». Lista cada cifra con su fuente; sin fuente se quita. Quita frases de IA. Sin clientes ni personas. No entres a LinkedIn ni publiques: dame textos y calendario con 3 horas o más entre piezas.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: textos y calendario
### M19 · Un buzón nuevo que llega a bandeja
- Nivel: Intermedio
- Para qué sirve: 4 semanas con gente real
- Qué necesitas: buzón con SPF, DKIM y DMARC
```
Mi buzón [correo] es nuevo. Comprueba, solo lectura, que SPF, DKIM y DMARC pasan. Cítame, con liga y fecha, las reglas de remitentes de Gmail y Yahoo. Hazme un calendario de 4 semanas: pocos correos diarios, a ritmo parejo, solo a gente que me conoce. Dime cuándo parar: quejas cerca de 0.10 % en Postmaster Tools, rebotes, correos en spam. No uses redes de buzones ni abras o contestes correos en automático.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: calendario y cuándo parar
### M20 · Narra con tu voz clonada
- Nivel: Intermedio
- Para qué sirve: tu voz por texto
- Qué necesitas: tu clon de voz
```
Abre mi cuenta de voz en [herramienta]. Solo mi propia voz. No subas ni borres audio. Dime el estado de mi clon (entrenado, verificado). Si falta verificar, detente: lo hago yo. Si está listo, genera «[frase]» con dos ajustes (A y B), transcribe ambas para confirmar que dicen lo mismo y enséñamelas.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: estado del clon y dos audios
### M20 · Genera tomas con IA sin quemar créditos
- Nivel: Intermedio
- Para qué sirve: cada toma con costo aprobado
- Qué necesitas: generador con créditos
```
En [generador], activa confirmar antes de generar. Pide UNA toma de 8 s: [descripción], sin personas, texto ni logos. Si el costo no es [N] créditos, no apruebes y avísame. Al bajar, saca 8 cuadros y dime si hay texto, logos o deformaciones. No lances otra sin mi sí.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: una toma revisada
### M20 · Un video de datos con solo HTML
- Nivel: Intermedio
- Para qué sirve: mismo resultado en cada render
- Qué necesitas: Node, ffmpeg y HyperFrames
```
Crea un proyecto HyperFrames de 20 s, 1920x1080: [dato] con título, cifra que cuenta y fuente. Corre check hasta 0 errores. Saca 4 cuadros y míralos: nada cortado ni encimado. Renderiza y confirma la duración con ffprobe.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: video de 20 s comprobado
### M23 · Entra a NVIDIA Inception y abre AWS
- Nivel: Intermedio
- Para qué sirve: requisitos y solicitud lista
- Qué necesitas: tu expediente
```
Abre nvidia.com/en-us/startups y aws.amazon.com/startups/credits. Dime, con cita textual, requisitos, beneficios y niveles. Llena la solicitud de Inception con mi expediente [archivo] y DETENTE antes de enviar. No crees cuentas.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: citas y formulario sin enviar
### M23 · Diez puertas sin repetir solicitud
- Nivel: Intermedio
- Para qué sirve: programas y qué ya pediste
- Qué necesitas: tu expediente y tu correo
```
Haz una tabla de programas de créditos (Cloudflare, Google Cloud, Microsoft, PostHog y más): liga oficial, monto público, requisitos, vigencia, qué no cubren, ¿califico? Antes busca en mi correo, en solo lectura, qué ya pedí. Ordena por «una puerta abre otra». No envíes nada.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: tabla ordenada de programas
### M24 · Publica tu app con cada cambio en GitHub
- Nivel: Intermedio
- Para qué sirve: subes un cambio y queda en línea
- Qué necesitas: repositorio y hospedaje
```
Conecta mi repositorio [liga] con [Vercel o Cloudflare] para que se publique solo con cada cambio. Enséñame cada pantalla antes de aceptar permisos. No agregues tarjeta ni cambies de plan.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: app publicada y permisos dados
### M25 · Compara tres modelos con tus preguntas
- Nivel: Intermedio
- Para qué sirve: cuál modelo chico te alcanza
- Qué necesitas: Kaggle y 8 preguntas
```
Arma un cuaderno de Kaggle que pruebe 3 modelos abiertos con mis 8 preguntas [lista] y una ficha FICTICIA. Imprime un JSON con respuesta, segundos y memoria. Luego dime, contra la ficha, cuáles inventaron datos.
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: aciertos, segundos y memoria
### M27 · Lo que internet ya sabe de tu negocio
- Nivel: Intermedio
- Para qué sirve: parecidos, subdominios y llaves
- Qué necesitas: un dominio tuyo
```
Solo lo mío y solo lectura. Para [mi dominio] busca en registros públicos: dominios parecidos ya registrados (solo DNS; no los visites ni escanees), subdominios en transparencia de certificados, vencimiento y candado del dominio (RDAP), documentos míos indexados (site:) y llaves en MIS repositorios públicos. Si ves una llave, no la uses ni la copies: dime dónde está. Lo que no confirmes sin cruzar la raya es «indicio, sin confirmar».
Detente y pide mi visto bueno ante contraseña, pago, envío de mensajes o correos y cambios de presupuesto.
```
- Qué te debe regresar: hallazgos e indicios
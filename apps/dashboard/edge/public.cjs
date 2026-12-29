// The snapshot has no action server. Publish only the interfaces it implements.
module.exports = function publish({save, json}) {
  const root = 'https://omona.tech';
  const text = (k, s, type = 'text/plain') => save(k, Buffer.from(s), type + '; charset=utf-8');
  const info = 'Consulta empresarial parcial por RFC o razón social. Verifica la fuente, licencia y corte de cada hecho. Figurar en un padrón histórico no acredita un contrato ni vigencia actual. El catálogo es de metadatos.';
  const catalog = root + '/datos/v1/fuentes';
  const abiertos = Object.values(require('../data/mapa/indice.json')), mapa = `${abiertos.reduce((n, x) => n + x.length, 0)} municipios de ${abiertos.length === 32 ? 'los 32 estados' : abiertos.length + ' estados, por ahora'}`;
  const docs = `# Omona · Datos MX
${info}
${require('./privado/api.mjs').documentar({info:{},paths:{}})}
- [Fuentes](${catalog})
- [Especificación](${root}/datos/openapi.json)
- [Avisos](${root}/datos/avisos)
`;
  text('/datos/llms.txt', docs);
  for (const path of ['/llms.txt','/llms-full.txt']) text(path, docs + `
- [Omona · Pentesting](${root}/): un simulacro de hackeo para tu empresa. Con permiso firmado, intentamos entrar a tu página, tu app o tu nube como lo haría un hacker. Te decimos por dónde se puede y cómo cerrarlo, con un reporte por cada falla comprobada. Se empieza con una llamada gratis de 30 minutos. Es un servicio aparte de la revisión defensiva de /seguridad.
- [Pentesting: qué es y qué recibes](${root}/pentesting)
- [Cuánto cuesta un pentest en México](${root}/cuanto-cuesta-un-pentest): rangos que publican otros proveedores, con fecha. No son precios de Omona.
- [Ejemplo de reporte de pentesting](${root}/ejemplo-reporte-pentest): empresa inventada, con plantilla de Word.
- [Qué es IDOR y cómo cerrarlo](${root}/blog/idor-que-es)
- [Preparación para SOC 2, ISO 27001 e ISO 42001](${root}/soc-2-iso-27001)
- [Más servicios](${root}/servicios): ventas, datos y marketing.
- [Mapa por municipio](${root}/datos/mapa): ${mapa}. Negocios, empleo formal, personas ocupadas, remesas, pobreza, sequía, dos fondos federales y vivienda, cada dato con periodo, institución y liga oficial. Una página por municipio, por ejemplo ${root}/datos/mapa/guanajuato/leon. Lo que la fuente no trae dice «sin dato».
- [Globo en vivo](${root}/datos/en-vivo): barcos, sismos, cámaras públicas y puntos de calor con la hora de cada dato. [La hora por la sombra](${root}/datos/en-vivo/sombra): con lugar, fecha y dirección de la sombra dice a qué hora se tomó una foto. [Antes y después](${root}/datos/en-vivo/antes-y-despues): el mismo lugar en dos años desde 2017, con fotos Sentinel-2 de 10 metros.
- [Blog](${root}/blog)
- [Seguridad](${root}/seguridad)
- [Mapa del sitio](${root}/sitemap.xml)
`);
  const responses = {200:{description:'Metadatos públicos',content:{'application/json':{schema:{type:'object'}}}}};
  const spec = {openapi:'3.1.0',info:{title:'Omona · Datos MX',version:'1.0.0',description:info},servers:[{url:root}],paths:{
    '/datos/v1/fuentes':{get:{summary:'Catálogo', responses}},
    '/datos/v1/fuentes/{slug}':{get:{summary:'Ficha de fuente',parameters:[{name:'slug',in:'path',required:true,schema:{type:'string'}}],responses:{...responses,404:{description:'Fuente no encontrada'}}}},
  }};
  require('./privado/api.mjs').documentar(spec);
  for (const path of ['/openapi.json','/datos/openapi.json']) json(path,spec);
  save('/.well-known/api-catalog',Buffer.from(JSON.stringify({linkset:[{anchor: catalog,'service-desc':[{href:root+'/datos/openapi.json',type:'application/json'}]}]})),'application/linkset+json');
  text('/datos/avisos', `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Avisos y correcciones · Datos MX</title><link rel="canonical" href="${root}/datos/avisos"><meta name="theme-color" content="#ffffff"><style>@font-face{font-family:D-DIN;src:url(/portada/letra/D-DIN.woff2) format("woff2");font-weight:400;font-display:swap}@font-face{font-family:D-DIN;src:url(/portada/letra/D-DIN-Bold.woff2) format("woff2");font-weight:700;font-display:swap}@font-face{font-family:OmonaSignos;src:url(/portada/letra/OmonaSignos-Bold.woff2) format("woff2");font-weight:700;font-display:swap}html{color-scheme:light;background:#fff}body{--omona-edicion:base-negra-2312;font:400 18px/1.65 D-DIN,OmonaSignos,sans-serif;letter-spacing:.02em;max-width:48rem;margin:7vh auto;padding:0 6vw;color:#0a0a0f;background:#fff}h1{font-size:clamp(28px,5vw,52px);font-weight:700;line-height:1.1;letter-spacing:.02em;text-transform:uppercase}a{color:inherit;text-underline-offset:4px;text-decoration-thickness:1px}a:focus-visible{outline:2px solid #0a0a0f;outline-offset:3px}main>a:first-child{font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;text-decoration:none}</style></head><body><main><a href="/datos">← Datos MX</a><h1>Avisos y correcciones</h1><p>${info}</p><p>La portada permite explorar una selección de sociedades mexicanas con evidencia empresarial fechada. No acredita vigencia, contratos ni intención de compra. Los conteos del DENUE corresponden a establecimientos.</p><p>Antes de decidir, revisa la fecha y la liga oficial de cada <a href="/datos/fuentes">fuente</a>. Para pedir una corrección o retiro, indica la página y el error a <a href="mailto:victor@omona.tech">victor@omona.tech</a>. No envíes datos personales ni documentos confidenciales.</p><a href="/privacidad">Privacidad</a></main></body></html>`, 'text/html');
};
// The snapshot has no action server. Publish only the interfaces it implements.
module.exports = function publish({save, json}) {
  const root = 'https://omona.tech';
  const text = (k, s, type = 'text/plain') => save(k, Buffer.from(s), type + '; charset=utf-8');
  const info = 'Catálogo de solo lectura. Solo metadatos y diccionarios. Sin filas, búsquedas por RFC, paquetes, verificadores en línea, pagos ni MCP.';
  const catalog = root + '/datos/v1/fuentes';
  const docs = `# Omona · Datos MX
${info}

- [Fuentes](${catalog})
- [Especificación](${root}/datos/openapi.json)
- [Avisos](${root}/datos/avisos)
`;
  text('/datos/llms.txt', docs);
  for (const path of ['/llms.txt','/llms-full.txt']) text(path, docs + `
- [Omona](${root}/)
- [Blog](${root}/blog)
- [Seguridad](${root}/seguridad)
- [Mapa del sitio](${root}/sitemap.xml)
`);
  const responses = {200:{description:'Metadatos públicos',content:{'application/json':{schema:{type:'object'}}}}};
  const spec = {openapi:'3.1.0',info:{title:'Omona · Datos MX',version:'1.0.0',description:info},servers:[{url:root}],paths:{
    '/datos/v1/fuentes':{get:{summary:'Catálogo', responses}},
    '/datos/v1/fuentes/{slug}':{get:{summary:'Ficha de fuente',parameters:[{name:'slug',in:'path',required:true,schema:{type:'string'}}],responses:{...responses,404:{description:'Fuente no encontrada'}}}},
  }};
  for (const path of ['/openapi.json','/datos/openapi.json']) json(path,spec);
  save('/.well-known/api-catalog',Buffer.from(JSON.stringify({linkset:[{anchor: catalog,'service-desc':[{href:root+'/datos/openapi.json',type:'application/json'}]}]})),'application/linkset+json');
  text('/datos/avisos', `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Avisos y correcciones · Datos MX</title><link rel="canonical" href="${root}/datos/avisos"><style>body{font:1.15rem/1.6 system-ui;max-width:42rem;margin:8vh auto;padding:1rem}a{color:#1414e6}</style></head><body><main><a href="/datos">← Datos MX</a><h1>Avisos y correcciones</h1><p>${info}</p><p>La portada permite explorar una muestra independiente de empresas del padrón municipal de Puebla. No acredita vigencia, contratos ni intención de compra. Los conteos del DENUE corresponden a establecimientos.</p><p>Antes de decidir, revisa la fecha y la liga oficial de cada <a href="/datos/fuentes">fuente</a>. Para pedir una corrección o retiro, indica la página y el error a <a href="mailto:victor@omona.tech">victor@omona.tech</a>. No envíes datos personales ni documentos confidenciales.</p><a href="/privacidad">Privacidad</a></main></body></html>`, 'text/html');
};

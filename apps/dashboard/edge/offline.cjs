const sources=require('./catalogo.json');
const local=global.fetch;
global.fetch=async(input,opts)=>{
 const u=new URL(input.url||input);
 if(u.origin==='http://127.0.0.1:32489')return local(input,opts);
 const prefix='/v1/fuentes', key=u.pathname.slice(prefix.length);
 if(u.origin==='https://omona-datos-mx.victor-3aa.workers.dev' && u.pathname.startsWith(prefix) && Object.hasOwn(sources,key))return Response.json(sources[key]);
 throw Error('Offline build: unsupported request');
};

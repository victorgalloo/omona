// Fuentes fuera de línea mientras se confirma su licencia. Este archivo manda: el Worker contesta 410 en sus rutas, el MCP avisa y el build falla si vuelven sus datos.
// Para regresar una: confirmar la licencia, quitarla de aquí, devolver sus bloques a edge/privado/bloques y su ficha a catalogo.json y fuentes.json.
export const MOTIVO='Fuente retirada mientras se confirma su licencia.';
export const DESDE='2026-12-23';
/** ficha del catálogo → rutas de /datos/v1, que son también los nombres de herramienta y de paquete */
export const FUENTES={
 'se-siem-establecimientos':['siem'],
 'se-prosoft-beneficiarios':['prosoft'],
 'profepa-certificados-ambientales':['ambiental'],
 'sener-hidrocarburos':['pozos','reservas','gas'],
};
export const RUTAS=Object.values(FUENTES).flat();
export const aviso=fuente=>({error:MOTIVO,status:410,fuente,retirada_desde:DESDE,catalogo:'https://omona.tech/datos/fuentes'});
export const fuenteDe=ruta=>Object.keys(FUENTES).find(k=>FUENTES[k].includes(ruta));
/** Fuente retirada a la que apunta una ruta web, o undefined. */
export function retirada(p){
 const ficha=/^(?:\/md)?\/datos\/(?:v1\/)?fuentes\/([^/]+)$/.exec(p)?.[1];
 if(ficha&&Object.hasOwn(FUENTES,ficha))return ficha;
 return p.startsWith('/datos/v1/')?fuenteDe(p.slice(10)):undefined;
}
/** Los paquetes retirados no se leen aunque alguien los vuelva a subir. */
export const sinRetiradas=assets=>({fetch(r){
 const n=new URL(r.url??r).pathname.slice(1).replace(/\.bin$/,'');
 return RUTAS.includes(n)?Promise.resolve(new Response(null,{status:404})):assets.fetch(r);
}});

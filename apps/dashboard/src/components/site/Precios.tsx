"use client";
import {useState} from 'react';

type Page={bloque?:number;pagina:number};
type Data={filas:{permiso:string;producto:string;fecha:string;precio:string;fila:number;columna:string}[];
 siguiente:Page|null;bloque:number|null;bloques:number;pagina:number;fuente:string;corte:string;url:string;licencia:string;licencia_url:string;nota:string};
export function Precios(){
 const [data,set]=useState<Data>();
 const [status,msg]=useState('');
 const [busy,wait]=useState(false);
 const [limite,limitar]=useState(921);
 const [exact,change]=useState(false);
 async function buscar(form:HTMLFormElement,next?:Page){
  const params=new URLSearchParams();
  new FormData(form).forEach((v,k)=>{if(v)params.set(k,String(v).trim())});
  if(next){params.set('pagina',String(next.pagina));if(next.bloque)params.set('bloque',String(next.bloque))}
  set(undefined);wait(true);msg('Consultando…');
  try{
   const res=await fetch('/datos/v1/precios?'+params,{cache:'no-store'});
   if(!res.ok){msg(res.status===400?'Revisa el permiso o la fecha.':'Fuente no disponible. Intenta de nuevo.');return}
   const d:Data=await res.json();set(d);msg(d.filas.length?`Bloque ${d.bloque} de ${d.bloques} · Página ${d.pagina}`:d.siguiente?`Sin coincidencias en el bloque ${d.bloque}. Prueba el siguiente.`:'Sin coincidencias en esta consulta.');
  }catch{msg('Fuente no disponible. Intenta de nuevo.')}finally{wait(false)}
 }
 const cls='w-full min-w-0 border bg-white p-2 text-black';
 return <details id="precios" className="my-4 border-b py-3 break-words">
  <summary className="cursor-pointer font-bold">Consultar precios históricos de gasolina y diésel →</summary>
  <p className="my-3">Busca un permiso exacto o recorre los bloques. La fecha indica cuándo aparece por primera vez cada precio en la selección, no cuánto costaba el combustible ese día en todas las estaciones.</p>
  <form onChange={()=>{set(undefined);msg('')}} onSubmit={e=>{e.preventDefault();void buscar(e.currentTarget)}}>
   <fieldset disabled={busy} className="grid min-w-0 gap-3 md:grid-cols-4">
    <label className="min-w-0">Estaciones<select className={cls} name="seleccion" onChange={e=>limitar(e.target.value==='complemento'?38:e.target.value?4:921)}><option value="">Selección principal</option><option value="adicional">72 permisos adicionales</option><option value="complemento">581 permisos complementarios</option></select></label>
    <label className="min-w-0">Permiso<input className={cls} name="permiso" maxLength={32} onChange={e=>change(!!e.target.value)} /></label>
    <label className="min-w-0">Bloque (1 a {limite})<input className={cls} type="number" min="1" key={limite} max={limite} name="bloque" disabled={exact} defaultValue="1" /></label>
    <label className="min-w-0">Producto<select className={cls} name="producto"><option value="">Todos</option>{['Regular','Premium','Diésel Automotriz','DUBA','Diésel Agrícola_Marino'].map(k=><option key={k}>{k}</option>)}</select></label>
    <label className="min-w-0">Primera fecha<input className={cls} name="fecha" type="date" min="2017-01-01" max="2026-10-31" /></label>
    <button className="bg-black p-2 text-white">Ver precios</button>
   </fieldset>
   <p role="status" className="my-3">{status}</p>
   {data&&<><p><a className="underline" href={data.url}>{data.fuente}</a> · Corte {data.corte} · <a className="underline" href={data.licencia_url}>{data.licencia}</a></p><p>{data.nota}</p>
    <ul>{data.filas.map(x=><li key={x.permiso+x.producto+x.fecha} className="border-b py-2">{x.permiso} · {x.producto} · {x.fecha} · Precio reportado: <b>{x.precio}</b> · Celda {x.columna}{x.fila}</li>)}</ul>
    {data.siguiente&&<button type="button" className="my-2 underline" onClick={e=>void buscar(e.currentTarget.form!,data.siguiente!)}>Siguiente →</button>}</>}
  </form>
 </details>
}
"use client";
import {useState} from 'react';

type Resultado = {filas:{clee:string;id:number;municipio:string;scian:string}[];siguiente:string|null;fuente:string;corte:string;nota:string;licencia:string;licencia_url:string;urls:string[]};
export function Establecimientos(){
 const [datos,set]=useState<Resultado>();
 const [mensaje,informar]=useState('');
 const [busy,cargando]=useState(false);
 async function consulta(form:HTMLFormElement,cursor?:string){
  const params=new URLSearchParams();
  for(const [k,v] of Array.from(new FormData(form).entries()))if(v)params.set(k,String(v));
  const grupo=params.get('corte');if(grupo==='detalle'||grupo==='formas'||grupo==='sociedades'){params.delete('corte');params.set('seleccion',grupo)}
  if(params.has('clee')){params.delete('entidad');params.delete('scian')}
  if(cursor)params.set('cursor',cursor);
  cargando(true);informar('Consultando…');set(undefined);
  try{
   const r=await fetch('/datos/v1/establecimientos?'+params,{cache:'no-store'});
   if(!r.ok)throw Error();
   const d:Resultado=await r.json();set(d);informar(d.filas.length?'':'Sin coincidencias en esta selección.');
  }catch{informar('Consulta no disponible. Revisa los códigos y vuelve a intentar.')}finally{cargando(false)}
 }
 return <details className="my-4 border-y py-3" id="establecimientos">
  <summary className="cursor-pointer font-bold">Consultar establecimientos por CLEE o actividad →</summary>
  <p className="my-3">Usa la clave de entidad del INEGI y, si quieres, los primeros dígitos de la actividad. Una CLEE exacta sustituye ambos filtros. Los cortes históricos solo incluyen claves e identificadores no repetidos en cortes posteriores. En la selección adicional de noviembre, el municipio o la actividad que reporta el INEGI difieren de los dígitos de la CLEE. La ausencia no prueba un cierre.</p>
  <form onChange={()=>{set(undefined);informar('')}} onSubmit={e=>{e.preventDefault();void consulta(e.currentTarget)}}>
   <fieldset disabled={busy} className="flex min-w-0 flex-wrap items-end gap-3">
    <label>Corte del DENUE<select className="block border p-2" name="corte">
     <option value="">Noviembre 2026</option>
     <option value="sociedades">Nov. 2026 · otras formas societarias</option>
     <option value="formas">Nov. 2026 · rurales y financieras</option>
     <option value="detalle">Nov. 2026 · adicional</option>
     <option value="2025-05-22">Mayo 2025 · histórico</option>
     <option value="2024-11-26">Noviembre 2024 · histórico</option>
     <option value="2024-05">Mayo 2024 · histórico</option>
     <option value="2023-11">Noviembre 2023 · histórico</option>
     <option value="2022-05">Mayo 2022 · histórico</option>
     <option value="2021-11">Noviembre 2021 · histórico</option>
     <option value="2021-05">Mayo 2021 · histórico</option>
    </select></label>
    <label>Entidad<input className="block w-24 border p-2" name="entidad" defaultValue="01" pattern="0[1-9]|[12][0-9]|3[012]" /></label>
    <label>SCIAN<input className="block w-32 border p-2" name="scian" pattern="[0-9]{2,6}" placeholder="Ej. 46" /></label>
    <label className="min-w-0">CLEE<input className="block w-full border p-2" name="clee" pattern="[0-9]{26}[A-Z][0-9]" maxLength={28} /></label>
    <button className="bg-black p-3 text-white">Consultar</button>
   </fieldset>
   <p role="status">{mensaje}</p>
   {datos&&<><p className="my-3">Fuente: {datos.fuente}. Corte: {datos.corte}. {datos.nota} <a className="underline" href={datos.licencia_url}>{datos.licencia}</a> {datos.urls.map((u,i)=><a className="underline" key={u} href={u}> Archivo INEGI {i+1} (ZIP) </a>)}</p>
   <ul>{datos.filas.map(x=><li key={x.clee} className="break-all border-t py-2">CLEE {x.clee} · ID {x.id} · Municipio {x.municipio} · SCIAN {x.scian}</li>)}</ul>
   {datos.siguiente&&<button className="underline" type="button" onClick={e=>void consulta(e.currentTarget.form!,datos.siguiente!)}>Siguientes establecimientos →</button>}</>}
  </form>
 </details>
}
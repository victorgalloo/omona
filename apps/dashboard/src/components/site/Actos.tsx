"use client";
import {useState} from 'react';
type Serie={folio:string;fecha_otorgamiento:string;tipo:string;acto:string};
type Data={filas:Serie[];total:number;siguiente:{pagina:number}|null;fuente:string;fuente_url:string;licencia:string;licencia_url:string;corte:string;aviso:string};
export function Actos(){
 const [data,set]=useState<Data>();const [page,go]=useState(1);const [busy,wait]=useState(false);const [status,msg]=useState('');
 async function buscar(n:number){
  set(undefined);wait(true);msg('Consultando…');
  try{const r=await fetch('/datos/v1/actos?pagina='+n,{cache:'no-store'});if(!r.ok)throw Error();
   const d:Data=await r.json();go(n);set(d);msg(`${d.total} actos · Página ${n}`);
  }catch{msg('Fuente no disponible. Intenta de nuevo.')}finally{wait(false)}
 }
 return <details id="actos" className="my-4 border-b py-3 break-words">
  <summary className="cursor-pointer font-bold">Otros permisos de telefonía, internet y similares: tipo y fecha →</summary>
  <p className="my-3">Consulta el tipo y la fecha de otorgamiento en el registro de marzo de 2026. El registro no especifica el uso. El folio identifica el acto, no a la empresa.</p>
  <button type="button" disabled={busy} onClick={()=>void buscar(1)}>Ver desde la primera página</button>
  <p role="status">{status}</p>
  {data&&<><p><a href={data.fuente_url} className="underline">{data.fuente}</a> · {data.corte} · <a href={data.licencia_url} className="underline">{data.licencia}</a></p><p>{data.aviso}</p>
  <div className="max-w-full overflow-x-auto" tabIndex={0}><table className="w-full text-left tabular-nums"><thead><tr>{['Folio electrónico','Fecha de otorgamiento','Tipo','Acto'].map(x=><th className="p-2" key={x}>{x}</th>)}</tr></thead>
  <tbody>{data.filas.map(f=><tr key={f.folio} className="border-t">{[f.folio,f.fecha_otorgamiento,f.tipo,f.acto].map((x,i)=><td className="p-2" key={i}>{x}</td>)}</tr>)}</tbody></table></div>
  <div className="flex justify-between py-3">{page>1&&<button type="button" onClick={()=>void buscar(page-1)}>← Anterior</button>}{data.siguiente&&<button type="button" onClick={()=>void buscar(page+1)}>Siguiente →</button>}</div></>}
 </details>
}
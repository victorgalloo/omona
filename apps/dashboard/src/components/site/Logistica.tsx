"use client";
import {useState} from 'react';
type Serie={renglon:number;permiso:string;otorgamiento:string};
type Data={filas:Serie[];total:number;siguiente:{pagina:number}|null;fuente:string;fuente_url:string;licencia:string;licencia_url:string;corte:string;aviso:string};
export function Logistica(){
 const [data,set]=useState<Data>();const [page,go]=useState(1);const [busy,wait]=useState(false);const [status,msg]=useState('');
 async function buscar(n:number){
  set(undefined);wait(true);msg('Consultando…');
  try{const r=await fetch('/datos/v1/logistica?pagina='+n,{cache:'no-store'});if(!r.ok)throw Error();
   const d:Data=await r.json();go(n);set(d);msg(`${d.total} registros · Página ${n}`);
  }catch{msg('Fuente no disponible. Intenta de nuevo.')}finally{wait(false)}
 }
 return <details id="logistica" className="my-4 border-b py-3 break-words">
  <summary className="cursor-pointer font-bold">Consultar permisos de transporte, comercialización y distribución de gas LP →</summary>
  <p className="my-3">Consulta la fecha en que se otorgó cada permiso de transporte, comercialización y distribución de gas LP (TRA, COM, DIST/AUT y DIST/PLA). La fecha de otorgamiento es la que reporta la CNE. Puede ser anterior al año del permiso, que en esos casos coincide con el inicio de vigencia. No demuestra que siga vigente.</p>
  <button type="button" disabled={busy} onClick={()=>void buscar(1)}>Ver desde la primera página</button>
  <p role="status">{status}</p>
  {data&&<><p><a href={data.fuente_url} className="underline">{data.fuente}</a> · {data.corte} · <a href={data.licencia_url} className="underline">{data.licencia}</a></p><p>{data.aviso}</p>
  <div className="max-w-full overflow-x-auto" tabIndex={0}><table className="w-full text-left tabular-nums"><thead><tr>{['Renglón','Permiso','Otorgamiento'].map(x=><th className="p-2" key={x}>{x}</th>)}</tr></thead>
  <tbody>{data.filas.map(f=><tr key={f.renglon} className="border-t">{[f.renglon,f.permiso,f.otorgamiento].map((x,i)=><td className="p-2" key={i}>{x??'—'}</td>)}</tr>)}</tbody></table></div>
  <div className="flex justify-between py-3">{page>1&&<button type="button" onClick={()=>void buscar(page-1)}>← Anterior</button>}{data.siguiente&&<button type="button" onClick={()=>void buscar(page+1)}>Siguiente →</button>}</div></>}
 </details>
}
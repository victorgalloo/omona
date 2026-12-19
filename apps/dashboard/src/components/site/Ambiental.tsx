"use client";
import {useState} from 'react';
type Serie={no:number;instalacion:string;estado:string;tipo:string;vigencia_hasta:string};
type Data={filas:Serie[];total:number;siguiente:{pagina:number}|null;fuente:string;fuente_url:string;licencia:string;licencia_url:string;corte:string;aviso:string};
export function Ambiental(){
 const [data,set]=useState<Data>();const [page,go]=useState(1);const [busy,wait]=useState(false);const [status,msg]=useState('');
 async function buscar(n:number){
  set(undefined);wait(true);msg('Consultando…');
  try{const r=await fetch('/datos/v1/ambiental?pagina='+n,{cache:'no-store'});if(!r.ok)throw Error();
   const d:Data=await r.json();go(n);set(d);msg(`${d.total} certificados · Página ${n}`);
  }catch{msg('Fuente no disponible. Intenta de nuevo.')}finally{wait(false)}
 }
 return <details id="ambiental" className="my-4 border-b py-3 break-words">
  <summary className="cursor-pointer font-bold">Consultar certificados ambientales de PROFEPA →</summary>
  <p className="my-3">Instalaciones con certificado en el segundo trimestre de 2026. Consulta el tipo y la fecha de vencimiento que reportó PROFEPA en ese corte.</p>
  <button type="button" disabled={busy} onClick={()=>void buscar(1)}>Ver desde la primera página</button>
  <p role="status">{status}</p>
  {data&&<><p><a href={data.fuente_url} className="underline">{data.fuente}</a> · {data.corte} · <a href={data.licencia_url} className="underline">{data.licencia}</a></p><p>{data.aviso}</p>
  <div className="max-w-full overflow-x-auto" tabIndex={0}><table className="w-full text-left tabular-nums"><thead><tr>{['No.','Instalación','Estado según la fuente','Certificado','Vigencia hasta'].map(x=><th className="p-2" key={x}>{x}</th>)}</tr></thead>
  <tbody>{data.filas.map(f=><tr key={f.no} className="border-t">{[f.no,f.instalacion,f.estado,f.tipo,f.vigencia_hasta].map((x,i)=><td className="p-2" key={i}>{x??'—'}</td>)}</tr>)}</tbody></table></div>
  <div className="flex justify-between py-3">{page>1&&<button type="button" onClick={()=>void buscar(page-1)}>← Anterior</button>}{data.siguiente&&<button type="button" onClick={()=>void buscar(page+1)}>Siguiente →</button>}</div></>}
 </details>
}

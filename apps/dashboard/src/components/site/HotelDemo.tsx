'use client';
import { useState } from 'react';

// SECTUR / DataTur CC BY 4.0: destination, stars, resident and non-resident occupied rooms.
const sample: [string, number, number, number][] = [
  ['Celaya', 4, 12456, 763], ['Celaya', 5, 2329, 163],
  ['Guanajuato', 4, 12279, 0], ['Guanajuato', 5, 7136, 74],
  ['Irapuato', 4, 7552, 1833], ['Irapuato', 5, 3783, 0],
  ['León', 4, 26118, 5414], ['León', 5, 7010, 3315],
  ['Salamanca', 4, 2708, 1215], ['Salamanca', 5, 1314, 0],
  ['San Miguel de Allende', 4, 6297, 560], ['San Miguel de Allende', 5, 14341, 1436],
];

export function HotelDemo({lang}: {lang: 'en' | 'es'}) {
  const en = lang === 'en';
  const [stars, setStars] = useState(4);
  const ranked = sample.filter(row => row[1] === stars).map(([city,,a,b]) => ({city,a,b,total:a+b})).sort((x,y)=>y.total-x.total);
  const top = ranked[0];
  const fmt = (n:number) => n.toLocaleString('en-US');
  return <section id="demo" className="py-10 lg:py-16 text-black" aria-labelledby="demo-title">
    <p className="eyebrow">Datos MX · Guanajuato · {en ? 'Mexico' : 'México'}</p>
    <h1 id="demo-title" className="mt-4 max-w-[20ch] text-balance text-[clamp(34px,5vw,68px)] !leading-[1.04]">{en ? 'Which hotels should you pitch first?' : '¿A qué hoteles les venderías primero?'}</h1>
    <p className="mt-5 max-w-[62ch] text-lg">{en ? 'You sell hotel linens and have one sales trip. Omona brings scattered public data together to help you pick a destination. Change the hotel category and the answer changes.' : 'Vendes blancos para hoteles y solo puedes hacer un viaje. Omona reúne datos públicos dispersos para ayudarte a elegir destino. Cambia la categoría y cambia la respuesta.'}</p>
    <div className="mt-7 flex flex-wrap gap-2">{[4,5].map(n=><button type="button" key={n} aria-pressed={n===stars} onClick={()=>setStars(n)} className="border border-black px-4 py-3 text-base font-semibold aria-pressed:bg-black aria-pressed:text-white">{n} {en?'stars':'estrellas'}</button>)}</div>
    <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-14">
      <div aria-live="polite">
        <h2 className="text-[32px] !leading-tight" style={{color:'#1414E6'}}>{en?'Start in':'Empieza en'} {top.city}.</h2>
        <p className="mt-3 text-lg">{en?`Its ${stars}-star hotels recorded the most occupied rooms across six destinations in December 2024.`:`Sus hoteles de ${stars} estrellas registraron más cuartos ocupados que los de los otros cinco destinos en diciembre de 2024.`}</p>
        <p className="mt-4 font-semibold tabular-nums">{fmt(top.a)} + {fmt(top.b)} = {fmt(top.total)}</p>
        <p>{en?'Residents + non-residents.':'Residentes + no residentes.'}</p>
      </div>
      <ol className="pr-16 lg:pr-0">{ranked.map(({city,total})=><li key={city} className="mb-3"><div className="flex justify-between gap-3"><span>{city}</span><strong className="tabular-nums">{fmt(total)}</strong></div><div className="mt-1 h-1.5" style={{width:`${100*total/top.total}%`,background:city===top.city?'#1414E6':'black'}} /></li>)}</ol>
    </div>
    <p className="mt-5 max-w-[72ch] text-lg">{en?'Occupied rooms are a clue to linen use, not evidence of orders. Check recent occupancy and ask who buys linens before booking the trip.':'La ocupación da una pista del uso de blancos. No demuestra pedidos. Antes de viajar, revisa la ocupación reciente y confirma quién compra.'}</p>
    <p className="mt-4">SECTUR · DataTur · CC BY 4.0 · {en?'Omona calculations':'Cálculos de Omona'} · <a className="liga" href="/datos/v1/sectur-datatur/ocupacion_hotelera?periodo=2024-12&cve_ent=11&limite=100">{en?'Check the 29 source rows':'Ver las 29 filas originales'} →</a></p>
    <details className="my-6 border-y border-black py-4"><summary className="cursor-pointer font-semibold">{en?'How to reproduce this comparison':'Cómo reproducir la comparación'}</summary><p className="mt-3 max-w-[70ch] [overflow-wrap:anywhere]">{en?'Filter categoria by “4 estrellas” or “5 estrellas”. For each destino, add cuartos_ocupados_residentes and cuartos_ocupados_no_residentes. Sort from highest to lowest.':'Filtra categoria por “4 estrellas” o “5 estrellas”. Para cada destino suma cuartos_ocupados_residentes y cuartos_ocupados_no_residentes. Ordena de mayor a menor.'}</p></details>
    <p className="max-w-[76ch]"><a className="liga" href={en?'/en/data':'/datos'}>Datos MX</a> · <a className="liga" href="/datos/v1/fuentes">{en?'142 sources · 10,141,416 rows':'142 fuentes · 10,141,416 filas'}</a> · {en?'16 Dec 2026. Includes aggregates and derived rows, not counts of unique companies or customers.':'16 dic 2026. Incluye agregados y derivados. No son empresas únicas ni clientes.'}</p>
    <p className="mt-4 max-w-[76ch]">{en?'We cover Mexico today. Our goal is to build Mexico’s largest business database and expand across Latin America. Agents can help with research; security controls limit access.':'Hoy cubrimos México. Aspiramos a construir la mayor base empresarial del país y extenderla a Latinoamérica. Los agentes pueden apoyar la investigación y los controles de seguridad limitan el acceso.'}</p>
    <p className="mt-4 font-semibold">{en?'“I now work full-time on Omona.”':'«Ya me dedico a tiempo completo a Omona.»'} — Victor Gallo</p>
  </section>;
}

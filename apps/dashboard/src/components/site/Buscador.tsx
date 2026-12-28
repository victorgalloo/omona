'use client';
import { useCallback, useState, type ReactNode } from 'react';
import { Directorio } from './Directorio';
import { Negocios } from './Negocios';
import s from './Explorar.module.css';

/** Una sola búsqueda: arriba las empresas con RFC y abajo los establecimientos y negocios del INEGI. `cabeza`: el título, que va con el campo sobre la Tierra. */
export function Buscador({ cabeza }: { cabeza: ReactNode }) {
  const [pedido, setPedido] = useState({ q: '', n: 0 });
  const [otros, setOtros] = useState<number | null>(null);
  const alBuscar = useCallback((q: string) => setPedido((p) => ({ q, n: p.n + 1 })), []);
  return (
    <>
      <Directorio alBuscar={alBuscar} otros={otros} cabeza={cabeza} />
      <div className={s.caja}><Negocios pedido={pedido} alContar={setOtros} /></div>
    </>
  );
}

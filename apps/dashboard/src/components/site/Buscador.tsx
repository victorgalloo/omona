'use client';
import { useCallback, useState } from 'react';
import { Directorio } from './Directorio';
import { Negocios } from './Negocios';

/** Una sola búsqueda: arriba las empresas con RFC y abajo los establecimientos y negocios del INEGI. */
export function Buscador() {
  const [pedido, setPedido] = useState({ q: '', n: 0 });
  const [otros, setOtros] = useState<number | null>(null);
  const alBuscar = useCallback((q: string) => setPedido((p) => ({ q, n: p.n + 1 })), []);
  return (
    <>
      <Directorio alBuscar={alBuscar} otros={otros} />
      <Negocios pedido={pedido} alContar={setOtros} />
    </>
  );
}

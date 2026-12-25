/**
 * La orilla del vidrio dobla lo que pasa por detrás. El mapa dice, pixel por pixel, hacia dónde se corre el fondo: nada en el centro y
 * cada vez más hacia el filo (rojo = x, verde = y, 128 = quieto). Solo Chromium acepta un filtro SVG en `backdrop-filter`; los demás se
 * quedan con el desenfoque y los filos de `Menu.module.css`.
 */
export const doblaLuz = () =>
  !!(navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands.some((b) => b.brand === 'Chromium');

export function mapaDeLente(ancho: number, alto: number, radio: number, orilla: number): string {
  const l = document.createElement('canvas');
  [l.width, l.height] = [ancho, alto];
  const g = l.getContext('2d');
  if (!g) return '';
  const img = g.createImageData(ancho, alto);
  for (let y = 0, i = 0; y < alto; y++) {
    for (let x = 0; x < ancho; x++, i += 4) {
      // Distancia al filo de un rectángulo de esquinas redondas, y hacia dónde queda ese filo.
      const [px, py] = [x + 0.5 - ancho / 2, y + 0.5 - alto / 2];
      const [qx, qy] = [Math.abs(px) - ancho / 2 + radio, Math.abs(py) - alto / 2 + radio];
      const esquina = qx > 0 && qy > 0;
      const largo = Math.hypot(qx, qy) || 1;
      const d = radio - (esquina ? largo : Math.max(qx, qy));
      const [nx, ny] = esquina ? [qx / largo, qy / largo] : qx > qy ? [1, 0] : [0, 1];
      const f = Math.min(1, Math.max(0, 1 - d / orilla)) ** 2.2;
      img.data[i] = 128 - 127 * f * nx * Math.sign(px);
      img.data[i + 1] = 128 - 127 * f * ny * Math.sign(py);
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  return l.toDataURL();
}

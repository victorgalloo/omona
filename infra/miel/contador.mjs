export function init(q) {
  q('CREATE TABLE IF NOT EXISTS marcas(k TEXT PRIMARY KEY, tiempos TEXT, vence INTEGER, bloqueado INTEGER)');
  q('CREATE INDEX IF NOT EXISTS caduca ON marcas(vence)');
  q('CREATE TABLE IF NOT EXISTS avisos(minuto INTEGER PRIMARY KEY, cantidad INTEGER, ultimo INTEGER)');
  q('CREATE TABLE IF NOT EXISTS control(id INTEGER PRIMARY KEY, momento INTEGER)');
}
export function limpia(q, now) {
  q('DELETE FROM marcas WHERE vence<=?', now);
  q('DELETE FROM avisos WHERE minuto<?', Math.floor(now/60000)-60);
  q('DELETE FROM control WHERE momento<=?',now-3600000);
}
// Transacción síncrona única por acceso, sin extender un bloqueo vigente.
export function hit(q,k,now) {
  const row = q('SELECT * FROM marcas WHERE k=?',k)[0];
  if (row?.bloqueado && row.vence>now) return Math.ceil((row.vence-now)/1000);
  if (!row && q('SELECT count(*) AS n FROM marcas')[0].n>=2048) return 0;
  const times = row && !row.bloqueado ? JSON.parse(row.tiempos).filter(t=>t>now-600000) : [];
  times.push(now);
  const stop = times.length>=5;
  q('INSERT OR REPLACE INTO marcas VALUES(?,?,?,?)',k,stop?'[]':JSON.stringify(times),now+(stop?900000:600000),Number(stop));
  if (stop) q(`INSERT INTO avisos VALUES(?,1,?) ON CONFLICT(minuto) DO UPDATE SET cantidad=cantidad+1,ultimo=excluded.ultimo`,Math.floor(now/60000),now);
  return stop?900:0;
}

/**
 * Video corto que resume una nota del blog (canal de YouTube de Omona).
 * Un archivo por nota: data/videos/<slug>.json. Lo escribe la rutina de video
 * (~/.hermes/omona/video) al publicar; la nota no cambia. El póster vive en
 * public/blog/<slug>/video.jpg (propio: nada se pide a YouTube hasta el clic).
 */
import fs from 'fs';
import path from 'path';

export interface VideoNota {
  /** ID del video en YouTube (11 caracteres). */
  youtube: string;
  /** Título publicado en YouTube. */
  title: string;
  /** Duración en segundos. */
  seconds: number;
  /** Fecha de publicación, ISO 8601 con zona. */
  uploadDate: string;
  /** Lo que dice la voz, tal cual (también son los subtítulos). */
  transcript: string;
}

const DIR = path.join(process.cwd(), 'data', 'videos');

export function getVideo(slug: string): VideoNota | null {
  const f = path.join(DIR, `${slug}.json`);
  if (!fs.existsSync(f)) return null;
  const v = JSON.parse(fs.readFileSync(f, 'utf8')) as VideoNota;
  if (!/^[\w-]{11}$/.test(v.youtube)) throw new Error(`Video con ID inválido: ${f}`);
  return v;
}

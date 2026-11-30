'use client';

import { useState } from 'react';

/**
 * Franja del video de la nota: póster propio + botón. El reproductor de
 * YouTube (dominio sin cookies) solo se carga al pulsar; sin JavaScript queda
 * la liga al video. La transcripción va plegada debajo, en el HTML del servidor.
 */
export function VideoNota({
  youtube,
  title,
  seconds,
  poster,
  transcript,
  en,
}: {
  youtube: string;
  title: string;
  seconds: number;
  poster: string;
  transcript: string;
  en: boolean;
}) {
  const [abierto, setAbierto] = useState(false);
  const liga = `https://www.youtube.com/shorts/${youtube}`;
  return (
    <section aria-label={en ? 'Video summary' : 'Resumen en video'} className="mt-8 border-y border-hair py-5">
      {abierto ? (
        <div className="mx-auto w-full max-w-[315px]">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0&cc_load_policy=1`}
            title={title}
            width={315}
            height={560}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="block aspect-[9/16] h-auto w-full rounded-md border border-hair"
          />
        </div>
      ) : (
        <div className="flex items-center gap-5">
          <a href={liga} onClick={(e) => { e.preventDefault(); setAbierto(true); }} className="shrink-0" aria-label={en ? `Play video: ${title}` : `Reproducir video: ${title}`}>
            <img src={poster} alt="" width={90} height={160} loading="lazy" className="block h-[160px] w-[90px] rounded-md border border-hair object-cover" />
          </a>
          <div className="min-w-0">
            <p className="mono-label text-graphite">{en ? `Video · ${seconds} s · subtitled` : `Video · ${seconds} s · con subtítulos`}</p>
            <p className="mt-2 text-[15px] leading-snug text-obsidian">{en ? 'This guide in about a minute.' : 'Esta guía en poco más de un minuto.'}</p>
            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <button type="button" onClick={() => setAbierto(true)} className="border border-obsidian px-3 py-1.5 font-mono text-[12px] uppercase tracking-wide text-obsidian transition-colors hover:bg-obsidian hover:text-paper">
                {en ? '▶ Watch here' : '▶ Ver aquí'}
              </button>
              <a href={liga} className="font-mono text-[12px] text-charcoal underline decoration-hair underline-offset-2 hover:text-obsidian">
                {en ? 'Open on YouTube' : 'Abrir en YouTube'}
              </a>
            </p>
          </div>
        </div>
      )}
      <details className="mt-4">
        <summary className="mono-label cursor-pointer text-stone hover:text-obsidian">{en ? 'Transcript' : 'Transcripción'}</summary>
        <p className="mt-3 max-w-[68ch] text-[14px] leading-relaxed text-charcoal">{transcript}</p>
      </details>
    </section>
  );
}

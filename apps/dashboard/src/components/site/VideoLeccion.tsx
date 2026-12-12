'use client';

import { useState } from 'react';

/**
 * Video de una lección del Nivel 0 (16:9): póster propio + botón. El reproductor de YouTube (dominio sin cookies)
 * solo se carga al pulsar, para no pesarle a la página; sin JavaScript queda la liga al video.
 */
export function VideoLeccion({
  youtube,
  titulo,
  poster,
  minutos,
  primero = false,
}: {
  youtube: string;
  titulo: string;
  poster: string;
  minutos: string;
  primero?: boolean;
}) {
  const [abierto, setAbierto] = useState(false);
  const liga = `https://www.youtube.com/watch?v=${youtube}`;
  return (
    <div className="relative mt-4 w-full max-w-[760px] overflow-hidden rounded-md border border-hair bg-obsidian">
      {abierto ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0&cc_load_policy=1&hl=es`}
          title={titulo}
          width={760}
          height={428}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="block aspect-video h-auto w-full"
        />
      ) : (
        <a
          href={liga}
          onClick={(e) => {
            e.preventDefault();
            setAbierto(true);
          }}
          className="group relative block"
          aria-label={`Reproducir: ${titulo} (${minutos})`}
          data-video={youtube}
        >
          <img
            src={poster}
            alt=""
            width={960}
            height={540}
            loading={primero ? 'eager' : 'lazy'}
            decoding="async"
            className="block aspect-video h-auto w-full object-cover"
          />
          <span className="absolute bottom-3 right-3 rounded-[6px] bg-paper px-3 py-1.5 text-base font-semibold text-obsidian shadow-sm transition-transform group-hover:scale-105">
            ▶ Ver aquí · {minutos}
          </span>
        </a>
      )}
    </div>
  );
}

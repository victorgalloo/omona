'use client';

import { useState } from 'react';

/**
 * El video que hace de encabezado en una página de caso (encargo del 3-dic-2026): la misma mecánica de `VideoNota`,
 * pero grande. Póster propio a 9:16 con el botón de reproducir encima; el reproductor de YouTube (dominio sin cookies)
 * solo se carga al pulsar, en el mismo hueco; sin JavaScript el póster es la liga al Short. La transcripción va
 * plegada debajo, en el HTML del servidor. El ancho lo pone quien lo usa (`className`): el alto sale del 9:16.
 */
export function VideoCaso({
  youtube,
  title,
  poster,
  transcript,
  etiquetaBoton,
  etiquetaTranscripcion,
  en,
  className = '',
}: {
  youtube: string;
  title: string;
  poster: string;
  transcript: string;
  etiquetaBoton: string;
  etiquetaTranscripcion: string;
  en: boolean;
  className?: string;
}) {
  const [abierto, setAbierto] = useState(false);
  const liga = `https://www.youtube.com/shorts/${youtube}`;
  return (
    <div className={className}>
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[6px] border border-linea bg-white">
        {abierto ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0&cc_load_policy=1`}
            title={title}
            width={720}
            height={1280}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 block h-full w-full"
          />
        ) : (
          <a
            href={liga}
            onClick={(e) => {
              e.preventDefault();
              setAbierto(true);
            }}
            aria-label={en ? `Play video: ${title}` : `Reproducir video: ${title}`}
            className="group absolute inset-0 block"
          >
            {/* El póster es lo primero que se ve: sin carga diferida. */}
            <img src={poster} alt="" width={720} height={1280} fetchPriority="high" decoding="async" className="block h-full w-full object-cover" />
            {/* Botón abajo, sobre la foto: no tapa el titular del póster. */}
            <span className="absolute inset-0 flex items-end justify-center pb-[12%]">
              <span className="btn-fill pointer-events-none min-h-[52px] gap-2 px-6 text-[17px] group-hover:bg-black">
                <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4 fill-current">
                  <path d="M4 2.5v11l9-5.5z" />
                </svg>
                {etiquetaBoton}
              </span>
            </span>
          </a>
        )}
      </div>
      <details className="mt-3">
        <summary className="mono-label cursor-pointer text-obsidian">{etiquetaTranscripcion}</summary>
        <p lang="es" className="mt-3 text-pretty text-body text-obsidian">
          {transcript}
        </p>
      </details>
    </div>
  );
}

import { useState } from 'react';

interface Props {
  hint: string;
  samplePhoto?: string;
}

/** Pravá strana dvoustrany: tečkovaný rámeček, do kterého se „nalepí“ ukázková fotka. */
export function PhotoFrame({ hint, samplePhoto }: Props) {
  const [stuck, setStuck] = useState(false);

  return (
    <div className="flex h-full min-h-[22rem] flex-col items-center justify-center border-2 border-dotted border-line p-6 text-center">
      {stuck ? (
        <figure className="w-56 max-w-full -rotate-3 bg-white p-3 pb-10 shadow-[0_10px_30px_-12px_rgba(42,33,28,0.45)]">
          {samplePhoto ? (
            <img src={samplePhoto} alt="Ukázková fotka z rande" className="aspect-square w-full object-cover" />
          ) : (
            // Kreslená ukázka, dokud v configu není samplePhoto.
            <svg viewBox="0 0 200 200" className="aspect-square w-full bg-outline text-accent" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-label="Ukázková fotka: východ slunce">
              <path d="M20 140h160M45 160h110" />
              <path d="M60 140a40 40 0 0 1 80 0" />
              <path d="M100 70v-18M52 92l-13-13M148 92l13-13M36 122H18M182 122h-18" />
            </svg>
          )}
        </figure>
      ) : (
        <>
          <svg viewBox="0 0 24 24" className="h-7 w-7 text-muted" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M4 8h3l1.5-2h7L17 8h3v11H4z" />
            <circle cx="12" cy="13" r="3.2" />
          </svg>
          <p className="mt-3 max-w-[16rem] text-sm text-muted">{hint}</p>
        </>
      )}

      <button
        type="button"
        onClick={() => setStuck((s) => !s)}
        className="mt-6 text-sm text-accent underline decoration-line underline-offset-4 hover:decoration-accent"
      >
        {stuck ? 'Odlepit fotku' : 'Nalepit ukázkovou fotku'}
      </button>
    </div>
  );
}

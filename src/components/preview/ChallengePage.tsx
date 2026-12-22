import { useState } from 'react';
import type { Chapter, ProductPreview } from '../../lib/types';
import { Stars } from './Stars';

interface Props {
  chapter: Chapter;
  preview: ProductPreview;
}

/** Levá strana dvoustrany: výzva, datum, hodnocení a řádky na zápis. Všechno jde vyplnit. */
export function ChallengePage({ chapter, preview }: Props) {
  const [rating, setRating] = useState(0);
  const { sample } = chapter;

  return (
    <div className="relative flex h-full flex-col">
      <div className="flex items-baseline justify-between border-b border-line pb-3">
        <span className="text-sm text-muted">{chapter.name}</span>
        <span className="font-serif italic text-accent">
          {preview.unitLabel} {sample.number} / {preview.total}
        </span>
      </div>

      <h3 className="mt-6 font-serif text-4xl font-bold leading-[1.05] text-accent">{sample.title}</h3>
      <p className="mt-4 max-w-[34ch] leading-relaxed">{sample.task}</p>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-[1fr_auto]">
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">Datum a místo</span>
          <input
            type="text"
            placeholder="14. 2., Petřín"
            className="mt-1 w-full border-0 border-b border-line bg-transparent py-1.5 font-serif italic placeholder:text-muted/50 focus:border-accent focus:outline-none"
          />
        </label>
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">Naše hodnocení</span>
          <div className="mt-1">
            <Stars value={rating} onChange={setRating} />
          </div>
        </div>
      </div>

      <label className="relative mt-7 flex grow flex-col">
        <span className="font-serif text-lg italic text-accent">{preview.notesLabel}</span>
        {/* Obrys dvojice v pozadí řádků, stejně jako v tištěném deníku. */}
        <svg viewBox="0 0 260 300" fill="none" stroke="currentColor" strokeWidth="5" aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-[85%] text-outline">
          <circle cx="95" cy="45" r="38" />
          <circle cx="205" cy="80" r="32" />
          <path d="M5 300V230a90 90 0 0 1 180 0v70" />
          <path d="M140 300v-55a65 65 0 0 1 115 -40v95" />
        </svg>
        <textarea
          rows={6}
          placeholder="Zkuste si sem něco napsat…"
          className="dotted-lines relative mt-1 w-full grow resize-none border-0 bg-transparent p-0 font-serif italic placeholder:text-muted/50 focus:outline-none"
        />
      </label>
    </div>
  );
}

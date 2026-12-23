import { useState } from 'react';
import type { ProductPreview } from '../../lib/types';
import { ChallengePage } from './ChallengePage';
import { PhotoFrame } from './PhotoFrame';

/** Interaktivní náhled do deníku: jedna dvoustrana z každé kapitoly. */
export function SpreadViewer({ preview }: { preview: ProductPreview }) {
  const [index, setIndex] = useState(0);
  const chapter = preview.chapters[index];
  const last = preview.chapters.length - 1;

  return (
    <section id="nahled" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 sm:px-10">
      <h2 className="font-serif text-5xl italic text-accent">Nahlédněte dovnitř</h2>
      <p className="mt-4 max-w-xl text-lg leading-relaxed">
        Takhle vypadá jedna dvoustrana. Vlevo výzva a místo na zápis, vpravo fotka. Zkuste si ji vyplnit.
      </p>

      <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2" role="tablist" aria-label="Kapitoly">
        {preview.chapters.map((c, i) => (
          <button
            key={c.name}
            type="button"
            role="tab"
            aria-selected={i === index}
            onClick={() => setIndex(i)}
            className={`border-b pb-1 text-base ${
              i === index ? 'border-accent text-accent' : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>
      <p className="mt-4 max-w-xl text-muted">{chapter.intro}</p>

      {/* key = při přepnutí kapitoly se strana vyprázdní jako nová. */}
      <div key={chapter.name} className="mt-8 grid border border-line md:grid-cols-2">
        <div className="p-6 sm:p-9 md:border-r md:border-line">
          <ChallengePage chapter={chapter} preview={preview} />
        </div>
        <div className="border-t border-line p-6 sm:p-9 md:border-t-0">
          <PhotoFrame hint={preview.photoHint} samplePhoto={preview.samplePhoto} />
        </div>
      </div>

      <div className="mt-5 flex justify-between text-base">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setIndex(index - 1)}
          className="text-accent disabled:invisible"
        >
          Předchozí kapitola
        </button>
        <button
          type="button"
          disabled={index === last}
          onClick={() => setIndex(index + 1)}
          className="text-accent disabled:invisible"
        >
          Další kapitola
        </button>
      </div>
    </section>
  );
}

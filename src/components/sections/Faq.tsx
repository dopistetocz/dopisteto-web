import { site } from '../../data/site';
import type { Product } from '../../lib/types';

export function Faq({ items }: { items: Product['faq'] }) {
  if (items.length === 0) return null;

  return (
    <section id="otazky" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 sm:px-10">
      <h2 className="font-serif text-5xl italic text-accent">Časté otázky</h2>
      <div className="mt-10 max-w-2xl border-t border-line">
        {items.map((item) => (
          <details key={item.q} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-xl font-bold [&::-webkit-details-marker]:hidden">
              {item.q}
              <span aria-hidden="true" className="font-sans text-2xl font-normal text-accent transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="max-w-prose pb-6 leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </div>
      <p className="mt-8 text-muted">
        Nenašli jste odpověď? Napište na{' '}
        <a href={`mailto:${site.contact.email}`} className="text-accent underline underline-offset-4">
          {site.contact.email}
        </a>
        .
      </p>
    </section>
  );
}

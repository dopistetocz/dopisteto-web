import type { LegalDoc } from '../content/legal';
import { site } from '../data/site';

export function Legal({ doc }: { doc: LegalDoc }) {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 sm:px-10">
      <h1 className="font-serif text-5xl italic text-accent sm:text-6xl">{doc.title}</h1>

      {site.legalDraft && (
        <p className="mt-6 border-l-2 border-accent pl-4 text-accent">
          Pracovní verze. Text ještě neprošel právní kontrolou.
        </p>
      )}

      {doc.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="font-serif text-2xl font-bold">{section.heading}</h2>
          {section.body.map((paragraph) => (
            <p key={paragraph} className="mt-3 max-w-prose leading-relaxed">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}

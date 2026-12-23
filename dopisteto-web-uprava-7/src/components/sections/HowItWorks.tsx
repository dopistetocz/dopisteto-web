import type { Product } from '../../lib/types';

/** Postup v číslovaných krocích – stejný jako strana „Jak deník používat“ v deníku. */
export function HowItWorks({ steps }: { steps: Product['howTo'] }) {
  if (steps.length === 0) return null;

  return (
    <section id="jak-to-funguje" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 sm:px-10">
      <h2 className="font-serif text-5xl italic text-accent">Jak deník používat</h2>
      <ol className="mt-10 max-w-2xl border-t border-line">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-6 border-b border-line py-6">
            <span className="w-6 shrink-0 font-serif text-3xl text-accent">{i + 1}</span>
            <div>
              <h3 className="font-serif text-xl font-bold">{step.title}</h3>
              <p className="mt-1 text-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

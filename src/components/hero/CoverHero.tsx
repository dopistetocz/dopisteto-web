import { formatCzk } from '../../lib/pricing';
import type { Product } from '../../lib/types';
import { buttonClass } from '../ui/Button';
import { Circles } from './Circles';

const pad = (n: number) => String(n).padStart(2, '0');

/** Úvodní sekce = obálka deníku vysázená přímo na webu. */
export function CoverHero({ product }: { product: Product }) {
  const available = product.status === 'available';
  const chapters = product.preview?.chapters ?? [];

  return (
    <section className="relative overflow-hidden">
      <Circles
        animate
        className="pointer-events-none absolute -right-16 top-6 w-[62vw] max-w-[560px] text-accent sm:-right-10"
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl flex-col px-6 pb-10 pt-10 sm:px-10">
        <p className="text-sm text-muted">{product.kicker}</p>

        <div className="mt-auto pt-40">
          <h1 className="font-serif text-[clamp(4.5rem,17vw,13.5rem)] italic leading-[1.02] tracking-tight text-accent pb-[0.14em]">
            {product.name}
          </h1>
          <p className="mt-3 max-w-xl font-serif text-2xl leading-snug sm:mt-5 sm:text-3xl">{product.tagline}</p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            {available ? (
              <a href="#koupit" className={buttonClass('solid', 'w-full sm:w-auto')}>
                Koupit deník za {formatCzk(product.priceCzk)}
              </a>
            ) : (
              <span className="font-serif text-xl italic text-accent">Připravujeme</span>
            )}
            {product.preview && (
              <a href="#nahled" className="text-base underline decoration-line underline-offset-4 hover:decoration-accent">
                Nahlédnout dovnitř
              </a>
            )}
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-5">
          {chapters.length > 0 && (
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
              {chapters.map((c) => (
                <li key={c.name}>{c.name}</li>
              ))}
            </ul>
          )}
          <p className="mt-3 font-serif italic text-accent">Svazek {pad(product.volume)}</p>
        </div>
      </div>
    </section>
  );
}

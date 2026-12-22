import { Link } from 'react-router-dom';
import { products } from '../../data/products';
import { formatCzk } from '../../lib/pricing';
import { ProductPhoto } from './ProductPhoto';

const pad = (n: number) => String(n).padStart(2, '0');

/** Přehled všech svazků. Bere se automaticky z src/data/products.ts. */
export function EditionList() {
  if (products.length < 2) return null;

  return (
    <section id="edice" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 sm:px-10">
      <h2 className="font-serif text-5xl italic text-accent">Celá edice</h2>
      <p className="mt-4 max-w-xl text-lg leading-relaxed">
        Každý deník je jeden svazek. Další vznikají a přibudou sem, jakmile půjdou do tisku.
      </p>

      <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {[...products]
          .sort((a, b) => a.volume - b.volume)
          .map((p) => (
            <li key={p.slug}>
              <Link to={`/denik/${p.slug}`} className="group block">
                <ProductPhoto product={p} variant={p.variants[0]} className="w-full max-w-[15rem]" />
                <p className="mt-5 font-serif italic text-accent">Svazek {pad(p.volume)}</p>
                <h3 className="font-serif text-2xl font-bold group-hover:text-accent">{p.name}</h3>
                <p className="text-muted">{p.kicker}</p>
                <p className="mt-1">
                  {p.status === 'available' && formatCzk(p.priceCzk)}
                  {p.status === 'coming-soon' && 'Připravujeme'}
                  {p.status === 'sold-out' && 'Vyprodáno'}
                </p>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}

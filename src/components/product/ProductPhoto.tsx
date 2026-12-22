import type { Product, Variant } from '../../lib/types';
import { Circles } from '../hero/Circles';

interface Props {
  product: Product;
  variant: Variant;
  className?: string;
}

/**
 * Fotka produktu. Dokud varianta nemá v configu žádné fotky (images: []),
 * vykreslí se místo nich obálka v barvách varianty.
 */
export function ProductPhoto({ product, variant, className = '' }: Props) {
  const [main, ...rest] = variant.images;

  if (main) {
    return (
      <div className={className}>
        <img src={main} alt={`${product.name} – ${variant.name}`} className="w-full object-cover" />
        {rest.length > 0 && (
          <div className="mt-3 grid grid-cols-3 gap-3">
            {rest.map((src) => (
              <img key={src} src={src} alt="" className="aspect-square w-full object-cover" />
            ))}
          </div>
        )}
      </div>
    );
  }

  const { paper, accent, ink } = variant.colors;
  return (
    <div className={className}>
      <div
        className="relative flex aspect-[148/210] w-full flex-col overflow-hidden p-[8%] shadow-[0_24px_50px_-28px_rgba(42,33,28,0.55)]"
        style={{ background: paper, color: ink, border: `1px solid color-mix(in srgb, ${ink} 18%, ${paper})` }}
        role="img"
        aria-label={`Obálka deníku ${product.name}, varianta ${variant.name}`}
      >
        <span className="text-[0.7rem] opacity-70">{product.kicker}</span>
        <div className="absolute -right-[18%] top-[9%] w-[62%]" style={{ color: accent }}>
          <Circles />
        </div>
        <div className="mt-auto">
          <p className="font-serif text-[clamp(2.2rem,7vw,4rem)] italic leading-none" style={{ color: accent }}>
            {product.name}
          </p>
          <p className="mt-3 max-w-[22ch] font-serif text-sm leading-snug">{product.tagline}</p>
        </div>
        <p className="mt-[22%] font-serif text-xs italic" style={{ color: accent }}>
          Svazek {String(product.volume).padStart(2, '0')}
        </p>
      </div>
    </div>
  );
}

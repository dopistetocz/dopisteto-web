import { site } from '../../data/site';
import { useCart } from '../../features/cart/CartContext';
import { formatCzk, isPurchasable } from '../../lib/pricing';
import type { Product, Variant } from '../../lib/types';
import { Button, buttonClass } from '../ui/Button';
import { ProductPhoto } from './ProductPhoto';
import { VariantPicker } from './VariantPicker';

interface Props {
  product: Product;
  variant: Variant;
  onSelectVariant(id: string): void;
}

/** Sekce „Koupit“: fotka, parametry, výběr varianty, cena a tlačítko do košíku. */
export function BuyBox({ product, variant, onSelectVariant }: Props) {
  const cart = useCart();
  const canBuy = isPurchasable(product, variant);
  const notifyHref = `mailto:${site.contact.email}?subject=${encodeURIComponent(
    `Dejte mi vědět: ${product.name} (${variant.name})`,
  )}`;

  return (
    <section id="koupit" className="scroll-mt-20 border-y border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:px-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <ProductPhoto product={product} variant={variant} className="mx-auto w-full max-w-sm" />

        <div>
          <h2 className="font-serif text-5xl italic text-accent">Co držíte v ruce</h2>
          <p className="mt-4 max-w-prose text-lg leading-relaxed">{product.description}</p>

          {product.specs.length > 0 && (
            <dl className="mt-8 border-t border-line">
              {product.specs.map((s) => (
                <div key={s.label} className="flex gap-6 border-b border-line py-3">
                  <dt className="w-24 shrink-0 text-muted">{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8">
            <VariantPicker variants={product.variants} selectedId={variant.id} onSelect={onSelectVariant} />
          </div>

          <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-serif text-4xl font-bold text-accent">{formatCzk(product.priceCzk)}</span>
            {product.compareAtPriceCzk && (
              <s className="text-lg text-muted">{formatCzk(product.compareAtPriceCzk)}</s>
            )}
            <span className="text-muted">
              {product.freeShipping ? 'včetně dopravy přes Zásilkovnu' : 'plus doprava'}
            </span>
          </div>

          <div className="mt-6">
            {canBuy ? (
              <Button className="w-full sm:w-auto" onClick={() => cart.add(product.slug, variant.id)}>Přidat do košíku</Button>
            ) : (
              <>
                <p className="text-muted">
                  {product.status === 'sold-out' ? 'Momentálně vyprodáno.' : 'Tuto variantu připravujeme.'}
                </p>
                <a href={notifyHref} className={buttonClass('outline', 'mt-3')}>
                  Dejte mi vědět e-mailem
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

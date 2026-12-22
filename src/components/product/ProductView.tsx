import { useState } from 'react';
import type { Product } from '../../lib/types';
import { useTheme } from '../../theme/applyTheme';
import { CoverHero } from '../hero/CoverHero';
import { SpreadViewer } from '../preview/SpreadViewer';
import { Faq } from '../sections/Faq';
import { HowItWorks } from '../sections/HowItWorks';
import { BuyBox } from './BuyBox';

/**
 * Celá prodejní stránka jednoho deníku. Používá ji hlavní stránka (pro hlavní
 * produkt) i /denik/<slug>. Sekce bez obsahu v configu se samy vynechají.
 */
export function ProductView({ product }: { product: Product }) {
  const firstInStock = product.variants.find((v) => v.inStock) ?? product.variants[0];
  const [variantId, setVariantId] = useState(firstInStock.id);
  const variant = product.variants.find((v) => v.id === variantId) ?? firstInStock;

  useTheme(variant.colors);

  return (
    <>
      <CoverHero product={product} />
      {product.preview && <SpreadViewer preview={product.preview} />}
      <HowItWorks steps={product.howTo} />
      <BuyBox product={product} variant={variant} onSelectVariant={setVariantId} />
      <Faq items={product.faq} />
    </>
  );
}

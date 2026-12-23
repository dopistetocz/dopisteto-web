import { products } from '../data/products.js';
import { site } from '../data/site.js';
import type { CartItem, OrderLine, Product, ShippingMethod, Totals, Variant } from './types.js';

// Jediné místo, kde se počítají ceny. Používá ho web i server,
// takže server nikdy nevěří částce poslané z prohlížeče.

export function findProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function findVariant(product: Product, variantId: string): Variant | undefined {
  return product.variants.find((v) => v.id === variantId);
}

export function findShippingMethod(id: string): ShippingMethod | undefined {
  return site.shipping.methods.find((m) => m.id === id);
}

export function isPurchasable(product: Product, variant: Variant): boolean {
  return product.status === 'available' && variant.inStock;
}

/** Převede položky košíku na řádky s názvy a cenami. Neplatné položky vynechá. */
export function resolveLines(items: CartItem[]): OrderLine[] {
  const lines: OrderLine[] = [];
  for (const item of items) {
    const product = findProduct(item.slug);
    const variant = product && findVariant(product, item.variantId);
    const qty = Math.floor(Number(item.qty));
    if (!product || !variant || !isPurchasable(product, variant)) continue;
    if (!Number.isFinite(qty) || qty < 1 || qty > 20) continue;
    lines.push({
      slug: product.slug,
      variantId: variant.id,
      qty,
      name: product.name,
      variantName: variant.name,
      unitPriceCzk: product.priceCzk,
      lineTotalCzk: product.priceCzk * qty,
    });
  }
  return lines;
}

export function calcTotals(lines: OrderLine[], shippingMethodId: string): Totals {
  const subtotalCzk = lines.reduce((sum, l) => sum + l.lineTotalCzk, 0);
  const method = findShippingMethod(shippingMethodId);

  const productGrantsFree = lines.some((l) => findProduct(l.slug)?.freeShipping);
  const overThreshold =
    site.shipping.freeFromCzk !== null && subtotalCzk >= site.shipping.freeFromCzk;
  const freeShipping = productGrantsFree || overThreshold;

  const shippingCzk = freeShipping ? 0 : (method?.priceCzk ?? 0);
  return { subtotalCzk, shippingCzk, totalCzk: subtotalCzk + shippingCzk, freeShipping };
}

export function formatCzk(amount: number): string {
  return `${new Intl.NumberFormat('cs-CZ').format(amount)} Kč`;
}

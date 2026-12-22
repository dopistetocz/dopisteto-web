import { EditionList } from '../components/product/EditionList';
import { ProductView } from '../components/product/ProductView';
import { products } from '../data/products';
import { site } from '../data/site';

export function Home() {
  const featured = products.find((p) => p.slug === site.featuredProductSlug) ?? products[0];

  return (
    <>
      <ProductView product={featured} />
      <EditionList />
    </>
  );
}

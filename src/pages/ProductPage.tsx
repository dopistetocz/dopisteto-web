import { useParams } from 'react-router-dom';
import { EditionList } from '../components/product/EditionList';
import { ProductView } from '../components/product/ProductView';
import { findProduct } from '../lib/pricing';
import { NotFound } from './NotFound';

export function ProductPage() {
  const { slug = '' } = useParams();
  const product = findProduct(slug);
  if (!product) return <NotFound />;

  return (
    <>
      {/* key = při přechodu mezi deníky se stránka vykreslí celá znovu */}
      <ProductView key={product.slug} product={product} />
      <EditionList />
    </>
  );
}

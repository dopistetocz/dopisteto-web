import { Link } from 'react-router-dom';
import { site } from '../../data/site';
import { useCart } from '../../features/cart/CartContext';
import { products } from '../../data/products';

export function Header() {
  const cart = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-6 sm:px-10">
        <Link to="/" className="font-serif text-2xl italic text-accent">
          {site.brand.name}
        </Link>
        <nav className="flex items-center gap-6 text-base" aria-label="Hlavní">
          <Link to="/#nahled" className="hidden hover:text-accent sm:inline">
            Náhled
          </Link>
          {products.length > 1 && (
            <Link to="/#edice" className="hidden hover:text-accent sm:inline">
              Edice
            </Link>
          )}
          <Link to="/#otazky" className="hidden hover:text-accent sm:inline">
            Otázky
          </Link>
          <button type="button" onClick={cart.open} className="hover:text-accent">
            Košík ({cart.count})
          </button>
        </nav>
      </div>
    </header>
  );
}

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../features/cart/CartContext';
import { formatCzk, resolveLines } from '../../lib/pricing';
import { buttonClass } from '../ui/Button';

/** Košík vysunutý zprava. */
export function CartDrawer() {
  const cart = useCart();
  const lines = resolveLines(cart.items);
  const subtotal = lines.reduce((sum, l) => sum + l.lineTotalCzk, 0);

  useEffect(() => {
    if (!cart.isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && cart.close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cart]);

  if (!cart.isOpen) return null;

  return (
    <div className="fixed inset-0 z-40">
      <button type="button" aria-label="Zavřít košík" onClick={cart.close} className="absolute inset-0 bg-ink/40" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Košík"
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-paper p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-baseline justify-between border-b border-line pb-4">
          <h2 className="font-serif text-3xl italic text-accent">Košík</h2>
          <button type="button" onClick={cart.close} className="text-muted hover:text-ink">
            Zavřít
          </button>
        </div>

        {lines.length === 0 ? (
          <p className="mt-8 text-muted">Košík je prázdný. Přidejte deník a vraťte se sem.</p>
        ) : (
          <>
            <ul className="grow overflow-y-auto">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.variantId}`} className="border-b border-line py-5">
                  <div className="flex justify-between gap-4">
                    <div>
                      <p className="font-serif text-xl font-bold">{l.name}</p>
                      <p className="text-sm text-muted">{l.variantName}</p>
                    </div>
                    <p>{formatCzk(l.lineTotalCzk)}</p>
                  </div>
                  <div className="mt-3 flex items-center gap-4 text-sm">
                    <div className="flex items-center border border-line">
                      <button type="button" aria-label="Ubrat kus" onClick={() => cart.setQty(l.slug, l.variantId, l.qty - 1)} className="px-3 py-1">
                        −
                      </button>
                      <span className="min-w-8 text-center">{l.qty}</span>
                      <button type="button" aria-label="Přidat kus" onClick={() => cart.setQty(l.slug, l.variantId, l.qty + 1)} className="px-3 py-1">
                        +
                      </button>
                    </div>
                    <button type="button" onClick={() => cart.remove(l.slug, l.variantId)} className="text-muted underline underline-offset-4 hover:text-accent">
                      Odebrat
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-line pt-5">
              <div className="flex justify-between text-lg">
                <span>Mezisoučet</span>
                <span className="font-semibold">{formatCzk(subtotal)}</span>
              </div>
              <p className="mt-1 text-sm text-muted">Dopravu vyberete v dalším kroku.</p>
              <Link to="/objednavka" onClick={cart.close} className={buttonClass('solid', 'mt-5 w-full')}>
                Pokračovat k objednávce
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

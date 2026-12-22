import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CartItem } from '../../lib/types';

const STORAGE_KEY = 'dopisteto:cart';

interface CartContextValue {
  items: CartItem[];
  count: number;
  add(slug: string, variantId: string, qty?: number): void;
  setQty(slug: string, variantId: string, qty: number): void;
  remove(slug: string, variantId: string): void;
  clear(): void;
  isOpen: boolean;
  open(): void;
  close(): void;
}

const CartContext = createContext<CartContextValue | null>(null);

function load(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

const same = (i: CartItem, slug: string, variantId: string) => i.slug === slug && i.variantId === variantId;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(load);
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* úložiště není dostupné – košík vydrží jen do zavření stránky */
    }
  }, [items]);

  const add = useCallback((slug: string, variantId: string, qty = 1) => {
    setItems((prev) =>
      prev.some((i) => same(i, slug, variantId))
        ? prev.map((i) => (same(i, slug, variantId) ? { ...i, qty: Math.min(20, i.qty + qty) } : i))
        : [...prev, { slug, variantId, qty }],
    );
    setOpen(true);
  }, []);

  const setQty = useCallback((slug: string, variantId: string, qty: number) => {
    setItems((prev) =>
      qty < 1
        ? prev.filter((i) => !same(i, slug, variantId))
        : prev.map((i) => (same(i, slug, variantId) ? { ...i, qty: Math.min(20, qty) } : i)),
    );
  }, []);

  const remove = useCallback((slug: string, variantId: string) => {
    setItems((prev) => prev.filter((i) => !same(i, slug, variantId)));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      add,
      setQty,
      remove,
      clear,
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
    }),
    [items, add, setQty, remove, clear, isOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart musí být uvnitř <CartProvider>.');
  return ctx;
}

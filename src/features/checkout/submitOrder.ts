import { site } from '../../data/site';
import type { OrderConfirmation, OrderInput } from '../../lib/types';

export const LAST_ORDER_KEY = 'dopisteto:lastOrder';

export type SubmitResult =
  | { ok: true; redirectTo: string; external: boolean }
  | { ok: false; errors: string[] };

async function post<T>(url: string, body: unknown): Promise<{ status: number; data: T | null }> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  let data: T | null = null;
  try {
    data = (await res.json()) as T;
  } catch {
    /* odpověď není JSON */
  }
  return { status: res.status, data };
}

/**
 * Odešle objednávku podle site.payments.mode.
 *  - 'manual': uloží objednávku a pošle zákazníka na stránku s QR platbou
 *  - 'stripe': vytvoří platbu a pošle zákazníka na Stripe Checkout
 */
export async function submitOrder(input: OrderInput): Promise<SubmitResult> {
  try {
    if (site.payments.mode === 'stripe') {
      const { data } = await post<{ url?: string; errors?: string[] }>('/api/create-checkout', input);
      if (data?.url) return { ok: true, redirectTo: data.url, external: true };
      return { ok: false, errors: data?.errors ?? ['Platbu se nepodařilo založit. Zkuste to znovu.'] };
    }

    const { status, data } = await post<OrderConfirmation & { errors?: string[] }>('/api/create-order', input);
    if (status === 200 && data?.orderNumber) {
      sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(data));
      return { ok: true, redirectTo: '/dekujeme', external: false };
    }
    return { ok: false, errors: data?.errors ?? ['Objednávku se nepodařilo odeslat. Zkuste to znovu.'] };
  } catch {
    return {
      ok: false,
      errors: [`Server neodpovídá. Zkuste to za chvíli, nebo napište na ${site.contact.email}.`],
    };
  }
}

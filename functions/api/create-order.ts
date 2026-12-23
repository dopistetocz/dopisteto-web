import { buildOrderRecord, buildSpayd, validateOrder } from '../../src/lib/order.js';
import type { OrderConfirmation, OrderInput } from '../../src/lib/types.js';
import { notifyNewOrder, type Env } from '../_lib/notify.js';

// Cloudflare Pages Function: POST /api/create-order
// Přijme objednávku, pošle e-maily a vrátí údaje pro QR platbu.

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  let input: OrderInput | null = null;
  try {
    input = (await request.json()) as OrderInput;
  } catch {
    /* tělo není JSON */
  }
  if (!input?.customer || !Array.isArray(input.items)) {
    return json({ errors: ['Objednávka nemá správný tvar.'] }, 400);
  }

  const errors = validateOrder(input);
  if (errors.length) return json({ errors }, 400);

  const order = buildOrderRecord(input, 'manual');
  const emailSent = await notifyNewOrder(env, order, new URL(request.url).origin);

  const confirmation: OrderConfirmation = {
    orderNumber: order.orderNumber,
    totalCzk: order.totals.totalCzk,
    spayd: buildSpayd(order.totals.totalCzk, order.orderNumber),
    emailSent,
  };
  return json(confirmation);
};

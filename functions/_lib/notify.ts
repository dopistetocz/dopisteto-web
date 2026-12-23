import { site } from '../../src/data/site.js';
import { buildSpayd } from '../../src/lib/order.js';
import { findShippingMethod, formatCzk } from '../../src/lib/pricing.js';
import type { OrderRecord } from '../../src/lib/types.js';
import { signPaymentLink } from './sign.js';

/** Proměnné prostředí z Cloudflare Pages (Settings → Variables and Secrets). */
export interface Env {
  RESEND_API_KEY?: string;
  ORDER_EMAIL_FROM?: string;
  ORDER_NOTIFY_EMAIL?: string;
  /** Libovolný dlouhý náhodný text. Podepisuje odkaz „Platba přišla“ v e-mailu provozovateli. */
  ADMIN_SECRET?: string;
}

// Odesílání e-mailů přes Resend (https://resend.com).
// Další kanály (Telegram, Discord, Google tabulka) přidej do notifyNewOrder().

export const esc = (s: string) =>
  s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]!);

export async function sendEmail(env: Env, to: string, subject: string, html: string, replyTo?: string) {
  const key = env.RESEND_API_KEY;
  if (!key) {
    console.log(`[e-mail neodeslán – chybí RESEND_API_KEY] ${to}: ${subject}`);
    return false;
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.ORDER_EMAIL_FROM || `${site.brand.name} <onboarding@resend.dev>`,
      to: [to],
      subject,
      html,
      reply_to: replyTo,
    }),
  });
  if (!res.ok) console.error('[Resend]', res.status, await res.text());
  return res.ok;
}

export function deliveryText(order: OrderRecord): string {
  const c = order.input.customer;
  const method = findShippingMethod(order.input.shippingMethodId);
  const where = method?.requiresPickupPoint
    ? `${order.input.pickupPoint?.name ?? ''}${order.input.pickupPoint?.id ? ` (ID ${order.input.pickupPoint.id})` : ''}`
    : `${c.street}, ${c.zip} ${c.city}`;
  return `${method?.name ?? ''}: ${where}`;
}

function orderHtml(order: OrderRecord, forOwner: boolean, confirmUrl?: string): string {
  const { input, lines, totals } = order;
  const c = input.customer;
  const method = findShippingMethod(input.shippingMethodId);
  const delivery = method?.requiresPickupPoint
    ? `${input.pickupPoint?.name ?? ''}${input.pickupPoint?.id ? ` (ID ${input.pickupPoint.id})` : ''}`
    : `${c.street}, ${c.zip} ${c.city}`;

  const rows = lines
    .map(
      (l) =>
        `<tr><td>${esc(l.name)} – ${esc(l.variantName)}</td><td>${l.qty}×</td><td align="right">${formatCzk(l.lineTotalCzk)}</td></tr>`,
    )
    .join('');

  const bank = site.payments.bank;
  const payment = order.paid
    ? '<p><strong>Zaplaceno kartou.</strong></p>'
    : `<p><strong>Platba převodem</strong><br>
       Účet: ${esc(bank.accountDisplay || bank.iban || 'doplníme e-mailem')}<br>
       Částka: ${formatCzk(totals.totalCzk)}<br>
       Variabilní symbol: ${order.orderNumber}<br>
       Splatnost: ${site.payments.dueDays} dní</p>`;

  const confirmBtn = confirmUrl
    ? `<p style="margin:20px 0"><a href="${confirmUrl}" style="background:#8E2A1F;color:#F4EEE3;padding:12px 18px;text-decoration:none;font-family:Arial,sans-serif">Platba přišla – potvrdit zákazníkovi</a></p>
       <p style="font-size:12px;color:#7A6A5E">Tlačítko otevře stránku, kde odeslání potvrdíš. Zákazníkovi přijde e-mail, že platba dorazila a deník odesíláte.</p>`
    : '';
  const intro = forOwner
    ? `<p>Nová objednávka č. <strong>${order.orderNumber}</strong>.</p>${confirmBtn}`
    : `<p>Dobrý den,</p><p>děkujeme za objednávku č. <strong>${order.orderNumber}</strong>. ${
        order.paid
          ? 'Platbu jsme přijali a deník brzy odešleme.'
          : 'Jakmile přijde platba, deník odešleme.'
      }</p>`;

  return `<div style="font-family:Georgia,serif;color:#2A211C;max-width:560px">
    ${intro}
    <table cellpadding="6" style="border-collapse:collapse;width:100%">${rows}
      <tr><td colspan="2">Doprava: ${esc(method?.name ?? '')}</td><td align="right">${
        totals.shippingCzk === 0 ? 'zdarma' : formatCzk(totals.shippingCzk)
      }</td></tr>
      <tr><td colspan="2"><strong>Celkem</strong></td><td align="right"><strong>${formatCzk(totals.totalCzk)}</strong></td></tr>
    </table>
    ${payment}
    <p><strong>Doručení</strong><br>${esc(delivery)}</p>
    <p><strong>Zákazník</strong><br>${esc(c.name)}<br>${esc(c.email)}<br>${esc(c.phone)}</p>
    ${input.note ? `<p><strong>Poznámka</strong><br>${esc(input.note)}</p>` : ''}
    <p>${esc(site.brand.name)} · ${esc(site.contact.email)}</p>
  </div>`;
}

/** Pošle upozornění provozovateli a potvrzení zákazníkovi. Vrací, zda zákazníkův e-mail odešel. */
export async function notifyNewOrder(env: Env, order: OrderRecord, origin: string): Promise<boolean> {
  const ownerEmail = env.ORDER_NOTIFY_EMAIL || site.contact.email;
  const paidLabel = order.paid ? 'zaplaceno' : 'čeká na platbu';

  let confirmUrl: string | undefined;
  if (env.ADMIN_SECRET && !order.paid) {
    const { d, s } = await signPaymentLink(env.ADMIN_SECRET, {
      n: order.orderNumber,
      e: order.input.customer.email,
      m: order.input.customer.name,
      t: order.totals.totalCzk,
      d: deliveryText(order),
    });
    confirmUrl = `${origin}/api/confirm-payment?d=${d}&s=${s}`;
  }

  console.log('[objednávka]', JSON.stringify({ ...order, spayd: buildSpayd(order.totals.totalCzk, order.orderNumber) }));

  const [, customerSent] = await Promise.all([
    sendEmail(
      env,
      ownerEmail,
      `Nová objednávka ${order.orderNumber} (${formatCzk(order.totals.totalCzk)}, ${paidLabel})`,
      orderHtml(order, true, confirmUrl),
      order.input.customer.email,
    ),
    sendEmail(
      env,
      order.input.customer.email,
      `${site.brand.name}: potvrzení objednávky ${order.orderNumber}`,
      orderHtml(order, false),
      ownerEmail,
    ),
  ]);
  return customerSent;
}

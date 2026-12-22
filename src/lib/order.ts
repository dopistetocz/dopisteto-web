import { site } from '../data/site.js';
import { calcTotals, findShippingMethod, resolveLines } from './pricing.js';
import type { OrderInput, OrderRecord, PaymentMode } from './types.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Vrátí seznam chyb česky. Prázdné pole = objednávka je v pořádku. */
export function validateOrder(input: OrderInput): string[] {
  const errors: string[] = [];
  const c = input.customer;

  if (resolveLines(input.items).length === 0) errors.push('Košík je prázdný.');
  if (c.name.trim().length < 3) errors.push('Vyplňte jméno a příjmení.');
  if (!EMAIL_RE.test(c.email.trim())) errors.push('E-mail nemá správný tvar.');
  if (c.phone.replace(/\D/g, '').length < 9) errors.push('Vyplňte telefon, kurýr ho potřebuje.');

  const method = findShippingMethod(input.shippingMethodId);
  if (!method) {
    errors.push('Vyberte způsob dopravy.');
  } else if (method.requiresPickupPoint) {
    if (!input.pickupPoint?.name.trim()) errors.push('Vyberte výdejní místo.');
  } else {
    if (!c.street.trim() || !c.city.trim()) errors.push('Vyplňte ulici a město.');
    if (c.zip.replace(/\D/g, '').length !== 5) errors.push('PSČ má mít 5 číslic.');
  }

  if (!input.termsAccepted) errors.push('Potvrďte souhlas s obchodními podmínkami.');
  return errors;
}

/** Desetimístné číslo objednávky, které slouží i jako variabilní symbol. */
export function makeOrderNumber(now = new Date()): string {
  const yy = String(now.getFullYear()).slice(2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
  return `${yy}${mm}${dd}${rand}`;
}

export function buildOrderRecord(
  input: OrderInput,
  paymentMode: PaymentMode,
  orderNumber = makeOrderNumber(),
  paid = false,
): OrderRecord {
  const lines = resolveLines(input.items);
  return {
    orderNumber,
    createdAt: new Date().toISOString(),
    input,
    lines,
    totals: calcTotals(lines, input.shippingMethodId),
    paymentMode,
    paid,
  };
}

/** Text pro QR platbu ve formátu SPAYD. Bez IBAN v configu vrací null. */
export function buildSpayd(amountCzk: number, orderNumber: string): string | null {
  const iban = site.payments.bank.iban.replace(/\s/g, '').toUpperCase();
  if (!iban) return null;
  const msg = `${site.brand.name} ${orderNumber}`.toUpperCase().replace(/[^A-Z0-9 ]/g, '');
  return [
    'SPD*1.0',
    `ACC:${iban}`,
    `AM:${amountCzk.toFixed(2)}`,
    'CC:CZK',
    `X-VS:${orderNumber}`,
    `MSG:${msg}`,
  ].join('*');
}

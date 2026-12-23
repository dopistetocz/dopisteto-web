import { site } from '../data/site.js';
import { calcTotals, findShippingMethod, resolveLines } from './pricing.js';
import type { OrderInput, OrderRecord, PaymentMode } from './types.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Limity polí – stejné ve formuláři (maxLength) i v kontrole na serveru. */
export const LIMITS = { name: 60, email: 100, phone: 20, pickup: 150, note: 500 } as const;

export type FieldKey = 'name' | 'email' | 'phone' | 'pickup' | 'street' | 'city' | 'zip' | 'terms';

/** Telefon bez mezer a pomlček. Bere česká i slovenská čísla: 9 číslic, volitelně s +420/+421 nebo 00420/00421. */
export function normalizePhone(raw: string): string {
  return raw.replace(/[\s\-()./]/g, '');
}
/** CZ: 777 123 456, SK: 0905 123 456; obojí i s předvolbou +420/+421 (00420/00421). */
const PHONE_RE = /^(?:(?:\+|00)42[01][1-9]\d{8}|0?[1-9]\d{8})$/;
const NAME_RE = /^[\p{L}][\p{L}.'’-]*(?:\s+[\p{L}][\p{L}.'’-]*)+$/u;

/** Chyby po jednotlivých polích (česky). Prázdný objekt = vše v pořádku. */
export function validateFields(input: OrderInput): Partial<Record<FieldKey, string>> {
  const e: Partial<Record<FieldKey, string>> = {};
  const c = input.customer;

  const name = c.name.trim().replace(/\s+/g, ' ');
  if (!name) e.name = 'Vyplňte jméno a příjmení.';
  else if (name.length < 3 || name.length > LIMITS.name) e.name = `Jméno může mít 3 až ${LIMITS.name} znaků.`;
  else if (!NAME_RE.test(name)) e.name = 'Napište jméno i příjmení, jen písmena.';

  const email = c.email.trim();
  if (!email) e.email = 'Vyplňte e-mail.';
  else if (email.length > LIMITS.email || !EMAIL_RE.test(email)) e.email = 'E-mail nemá správný tvar.';

  const phone = normalizePhone(c.phone);
  if (!phone) e.phone = 'Vyplňte telefon, dopravce ho potřebuje.';
  else if (!PHONE_RE.test(phone)) e.phone = 'Telefon má mít 9 číslic (lze i s +420 nebo +421).';

  const method = findShippingMethod(input.shippingMethodId);
  if (!method) {
    e.pickup = 'Vyberte způsob dopravy.';
  } else if (method.requiresPickupPoint) {
    const p = (input.pickupPoint?.name ?? '').trim();
    if (!p) e.pickup = method.pickupProvider === 'alzabox' ? 'Vložte adresu AlzaBoxu.' : 'Vyberte výdejní místo.';
    else if (!input.pickupPoint?.id && (p.length < 6 || p.length > LIMITS.pickup || !/\p{L}/u.test(p) || !/\d/.test(p)))
      e.pickup = 'Vložte celou adresu včetně čísla, např. „Budějovická 615/47, Praha 4“.';
  } else {
    if (!c.street.trim() || !/\d/.test(c.street)) e.street = 'Vyplňte ulici a číslo popisné.';
    if (!c.city.trim()) e.city = 'Vyplňte město.';
    if (c.zip.replace(/\s/g, '').length !== 5 || /\D/.test(c.zip.replace(/\s/g, ''))) e.zip = 'PSČ má mít 5 číslic.';
  }

  if (!input.termsAccepted) e.terms = 'Potvrďte souhlas s obchodními podmínkami.';
  return e;
}

/** Vrátí seznam chyb česky. Prázdné pole = objednávka je v pořádku. */
export function validateOrder(input: OrderInput): string[] {
  const errors: string[] = [];
  if (resolveLines(input.items).length === 0) errors.push('Košík je prázdný.');
  if ((input.note ?? '').length > LIMITS.note) errors.push(`Poznámka může mít nejvýš ${LIMITS.note} znaků.`);
  return errors.concat(Object.values(validateFields(input)) as string[]);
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

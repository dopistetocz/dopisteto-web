// Podepsané odkazy pro potvrzení platby (HMAC-SHA256, bez databáze).
// Odkaz nese údaje o objednávce a podpis. Bez tajného klíče ADMIN_SECRET ho nikdo nepodvrhne.

export interface PaymentLinkData {
  /** číslo objednávky (= variabilní symbol) */
  n: string;
  /** e-mail zákazníka */
  e: string;
  /** jméno zákazníka */
  m: string;
  /** částka v Kč */
  t: number;
  /** doprava a kam se posílá */
  d: string;
}

const enc = new TextEncoder();

function toB64url(bytes: Uint8Array): string {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromB64url(s: string): Uint8Array {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
}

async function hmac(secret: string, msg: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(msg));
  return toB64url(new Uint8Array(sig));
}

export async function signPaymentLink(secret: string, data: PaymentLinkData): Promise<{ d: string; s: string }> {
  const d = toB64url(enc.encode(JSON.stringify(data)));
  return { d, s: await hmac(secret, d) };
}

export async function verifyPaymentLink(secret: string, d: string, s: string): Promise<PaymentLinkData | null> {
  if (!d || !s) return null;
  const expected = await hmac(secret, d);
  if (expected.length !== s.length) return null;
  let diff = 0;
  for (let i = 0; i < s.length; i++) diff |= expected.charCodeAt(i) ^ s.charCodeAt(i);
  if (diff !== 0) return null;
  try {
    return JSON.parse(new TextDecoder().decode(fromB64url(d))) as PaymentLinkData;
  } catch {
    return null;
  }
}

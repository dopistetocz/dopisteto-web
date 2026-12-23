import { site } from '../../src/data/site.js';
import { formatCzk } from '../../src/lib/pricing.js';
import { esc, sendEmail, type Env } from '../_lib/notify.js';
import { verifyPaymentLink, type PaymentLinkData } from '../_lib/sign.js';

// Cloudflare Pages Function: /api/confirm-payment
// GET  = stránka s rekapitulací a tlačítkem (odkaz z e-mailu sám nic neodešle,
//        takže ho nespustí ani poštovní programy, které odkazy předem otevírají).
// POST = pošle zákazníkovi e-mail „platba přišla, potvrzujeme objednávku“.

const page = (title: string, body: string, status = 200) =>
  new Response(
    `<!doctype html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<style>body{font-family:Georgia,serif;background:#F4EEE3;color:#2A211C;max-width:560px;margin:40px auto;padding:0 20px;line-height:1.5}
h1{color:#8E2A1F;font-weight:normal}button{background:#8E2A1F;color:#F4EEE3;border:0;padding:14px 20px;font-size:16px;cursor:pointer}
.muted{color:#7A6A5E;font-size:14px}</style></head><body>${body}</body></html>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } },
  );

async function readLink(request: Request, env: Env): Promise<PaymentLinkData | null> {
  if (!env.ADMIN_SECRET) return null;
  const url = new URL(request.url);
  return verifyPaymentLink(env.ADMIN_SECRET, url.searchParams.get('d') ?? '', url.searchParams.get('s') ?? '');
}

const invalid = () =>
  page('Neplatný odkaz', '<h1>Neplatný odkaz</h1><p>Odkaz je poškozený nebo chybí ADMIN_SECRET v nastavení Cloudflare.</p>', 400);

export const onRequestGet = async ({ request, env }: { request: Request; env: Env }) => {
  const o = await readLink(request, env);
  if (!o) return invalid();
  return page(
    `Potvrdit platbu ${o.n}`,
    `<h1>Potvrdit platbu</h1>
     <p>Objednávka č. <strong>${esc(o.n)}</strong><br>
        Zákazník: ${esc(o.m)} (${esc(o.e)})<br>
        Částka: <strong>${formatCzk(o.t)}</strong><br>
        ${esc(o.d)}</p>
     <p>Zkontroluj, že platba s variabilním symbolem <strong>${esc(o.n)}</strong> dorazila na účet.</p>
     <form method="post"><button type="submit">Platba přišla – poslat zákazníkovi potvrzení</button></form>
     <p class="muted">Kliknutím odešleš e-mail na ${esc(o.e)}. Když klikneš dvakrát, přijdou dva.</p>`,
  );
};

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  const o = await readLink(request, env);
  if (!o) return invalid();

  const html = `<div style="font-family:Georgia,serif;color:#2A211C;max-width:560px">
    <p>Dobrý den,</p>
    <p>potvrzujeme objednávku č. <strong>${esc(o.n)}</strong>. Platbu ${formatCzk(o.t)} jsme přijali, děkujeme.</p>
    <p>Deník My dva odešleme do dvou pracovních dnů.<br>${esc(o.d)}</p>
    <p>Jakmile balíček předáme dopravci, přijde vám od něj zpráva s informacemi o doručení.</p>
    <p>Ať se vám rande vydaří!<br>${esc(site.brand.name)} · ${esc(site.contact.email)}</p>
  </div>`;

  const ok = await sendEmail(env, o.e, `${site.brand.name}: platba přijata, objednávka ${o.n}`, html, site.contact.email);

  return ok
    ? page('Odesláno', `<h1>Hotovo</h1><p>Potvrzení odešlo na ${esc(o.e)}. Teď už jen zabalit a odeslat.</p>`)
    : page(
        'Nepodařilo se odeslat',
        `<h1>E-mail se nepodařilo odeslat</h1>
         <p>Zkontroluj v Cloudflare proměnnou RESEND_API_KEY a v Resendu ověřenou doménu. Bez ověřené domény Resend zákazníkům neposílá.</p>
         <p>Zatím můžeš zákazníkovi napsat ručně na ${esc(o.e)}.</p>`,
        502,
      );
};

# dopisteto – web s deníky

Web značky dopisteto. Prvním produktem je párový deník **My dva** (první edice za 299 Kč). Postaveno na React + TypeScript + Tailwind CSS + Vite. Kód je na GitHubu a web běží zdarma na **Cloudflare Pages** (adresa `dopisteto.pages.dev`, později vlastní doména).

Proč Cloudflare Pages: GitHub Pages podle svých pravidel nesmí sloužit jako e-shop a Vercel je zdarma jen pro nekomerční projekty. Cloudflare Pages komerční použití na bezplatném tarifu dovoluje.

## Obsah

1. [Spuštění na počítači](#1-spuštění-na-počítači)
2. [Kde se co mění](#2-kde-se-co-mění)
3. [Nasazení: GitHub + Cloudflare Pages](#3-nasazení-github--cloudflare-pages)
4. [Objednávky a QR platba](#4-objednávky-a-qr-platba)
5. [E-maily o objednávkách](#5-e-maily-o-objednávkách)
6. [Zásilkovna](#6-zásilkovna)
7. [Vlastní doména](#7-vlastní-doména)
8. [Před ostrým spuštěním](#8-před-ostrým-spuštěním)
9. [Struktura projektu](#9-struktura-projektu)

---

## 1. Spuštění na počítači

Potřebuješ [Node.js](https://nodejs.org) 20 nebo novější.

```bash
npm install
npm run dev
```

Web běží na `http://localhost:5173`. Funguje všechno kromě odeslání objednávky, protože serverová funkce ze složky `functions/` běží jen na Cloudflare.

Vyzkoušení i s objednávkou:

```bash
cp .env.example .dev.vars   # doplň hodnoty, které už máš
npm run dev:full            # sestaví web a pustí ho přes Cloudflare (wrangler)
```

## 2. Kde se co mění

| Co | Soubor |
| --- | --- |
| Název značky, kontakt, Instagram, provozovatel, doprava, účet pro QR platbu | `src/data/site.ts` |
| Cena, popis, ukázky výzev, fotky, barvy obálky, FAQ | `src/data/products.ts` |
| Obchodní podmínky, reklamace, osobní údaje | `src/content/legal.ts` |
| Fotky produktu | `public/images/my-dva/` |

Nový deník = nový objekt v poli `products`. Stránka, košík i objednávka vzniknou samy.

**Ukázky výzev:** na webu jsou jen výzvy z veřejné osmičky (Východ slunce pro dva, Večeře za dvě stovky, Souboj na okruhu, Noční linka, Oblékni mě). Ostatní nechte jako překvapení.

**Cena první edice:** `priceCzk: 299` a přeškrtnutá `compareAtPriceCzk: 499`. Po vyprodání vrať cenu na 499, smaž `compareAtPriceCzk` a případně zapni `freeShipping: true`.

## 3. Nasazení: GitHub + Cloudflare Pages

Kvůli anonymitě vše zakládej na **dopiste.to@gmail.com**, ne na osobní účty.

1. **GitHub:** založ nový účet (nebo organizaci) `dopisteto`. Vytvoř repozitář `dopisteto-web` (může být soukromý) a nahraj do něj obsah této složky (bez `node_modules` a `dist`).
2. **Cloudflare:** založ účet na [dash.cloudflare.com](https://dash.cloudflare.com) se stejným e-mailem.
3. Workers & Pages → Create → **Pages** → Connect to Git → vyber `dopisteto-web`.
4. Nastavení sestavení:
   - Framework preset: **Vite** (nebo None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Název projektu: `dopisteto` → adresa bude `https://dopisteto.pages.dev`
5. Settings → **Variables and Secrets**: doplň proměnné z `.env.example` (`RESEND_API_KEY` jako Secret).
6. Každý `git push` do hlavní větve web automaticky znovu nasadí.

Složka `functions/` se nasadí sama jako serverová funkce `POST /api/create-order`. Ostatní adresy (např. `/denik/my-dva`) obslouží Cloudflare automaticky přes `index.html`.

## 4. Objednávky a QR platba

Výchozí režim `payments.mode: 'manual'`:

1. Zákazník vyplní objednávku a vybere výdejní místo Zásilkovny.
2. Funkce `functions/api/create-order.ts` objednávku zkontroluje, přidělí číslo (zároveň variabilní symbol) a pošle e-maily.
3. Zákazník uvidí QR kód pro platbu převodem.

**Bez IBANu se QR kód nezobrazí.** Doplň ho do `src/data/site.ts` → `payments.bank.iban` (bez mezer) a `accountDisplay` (číslo účtu, jak ho uvidí zákazník).

Platba kartou přes Stripe v téhle verzi není. Funkce pro Stripe byly napsané pro Vercel a na Cloudflare by se musely přepsat.

## 5. E-maily o objednávkách

E-maily posílá [Resend](https://resend.com) (bezplatný tarif stačí).

1. Založ účet na **dopiste.to@gmail.com** a vytvoř API klíč.
2. V Cloudflare přidej Secret `RESEND_API_KEY`.

**Pozor:** dokud nemáš ověřenou vlastní doménu, Resend z adresy `onboarding@resend.dev` doručí e-mail jen na adresu, se kterou je účet založený. Upozornění na novou objednávku tedy chodit bude, ale potvrzení zákazníkům až po koupi domény a jejím ověření v Resendu. Do té doby zákazníkovi stačí stránka s QR platbou. Napiš mu případně z Gmailu sám.

Bez klíče se objednávky jen vypisují do logu funkce v Cloudflare (Workers & Pages → projekt → Functions → Logs).

### Potvrzení platby zákazníkovi

V Cloudflare přidej Secret `ADMIN_SECRET` (libovolný dlouhý náhodný text). V každém e-mailu o nové objednávce se pak objeví tlačítko **„Platba přišla – potvrdit zákazníkovi“**. Otevře stránku s rekapitulací a po kliknutí na tlačítko odejde zákazníkovi e-mail „Dobrý den, potvrzujeme objednávku…“. Odkaz je podepsaný, takže ho nikdo jiný nepodvrhne. Text e-mailu upravíš ve `functions/api/confirm-payment.ts`.

Zákazníkům Resend doručuje až s ověřenou doménou.

## 6. Zásilkovna

Ceny dopravy uprav v `src/data/site.ts` → `shipping.methods` podle svého ceníku.

Pro mapu výdejních míst si v klientské sekci Zásilkovny vezmi API klíč a ulož ho jako proměnnou `VITE_PACKETA_API_KEY`. Je potřeba při sestavení, takže po přidání spusť nové nasazení (Deployments → Retry deployment). Bez klíče zákazník napíše výdejní místo do textového pole.

## 7. Vlastní doména

Až koupíš `dopisteto.cz`:

1. Cloudflare Pages → projekt → **Custom domains** → přidej `dopisteto.cz` a postupuj podle návodu (nastavení DNS u registrátora, nebo převedení DNS na Cloudflare).
2. V `src/data/site.ts` přepiš `brand.url` na `https://dopisteto.cz`.
3. V Resendu ověř doménu a nastav `ORDER_EMAIL_FROM` např. na `dopisteto <objednavky@dopisteto.cz>`.

## 8. Před ostrým spuštěním

- [ ] Doplnit IBAN a číslo účtu (`site.ts`).
- [ ] Zkontrolovat údaje provozovatele (`site.ts` → `seller`). Jako podnikatel je musíš mít na webu uvedené. Na webu jsou jen v obchodních podmínkách a zásadách ochrany osobních údajů, v patičce je jen odkaz. Pokud nechceš ukazovat adresu bydliště, zvaž virtuální kancelář jako sídlo.
- [ ] Projít texty v `src/content/legal.ts` a pak přepnout `legalDraft: false`.
- [ ] Ověřit ceny Zásilkovny.
- [ ] Založit Instagram `dopisteto`. Jestli bude jméno jiné, oprav odkaz v `site.ts`.
- [ ] Udělat zkušební objednávku na `dopisteto.pages.dev`.

## 9. Struktura projektu

```
functions/
  api/create-order.ts   serverová funkce (Cloudflare Pages Functions)
  _lib/notify.ts        e-maily přes Resend
public/images/my-dva/   fotky produktu
src/
  data/site.ts          značka, kontakt, doprava, platby
  data/products.ts      katalog deníků
  content/legal.ts      právní texty
  components/…          části stránek
  pages/…               stránky (úvod, produkt, objednávka, poděkování, právní texty)
  lib/                  ceny, objednávky, typy
```

import type { SiteConfig } from '../lib/types.js';

/**
 * NASTAVENÍ ZNAČKY A OBCHODU
 * Vše, co se týká značky, provozovatele, dopravy a plateb, se mění jen tady.
 */
export const site: SiteConfig = {
  brand: {
    name: 'dopisteto',
    claim: 'Deníky, které dopíšete vy.',
    // Adresa z Cloudflare Pages. Po koupi domény přepiš na https://dopisteto.cz.
    url: 'https://dopisteto.pages.dev',
  },

  contact: {
    email: 'dopiste.to@gmail.com',
    // Odkaz na profil, až bude účet založený. Prázdné = odkaz se nezobrazí.
    instagram: 'https://www.instagram.com/dopisteto/',
  },

  seller: {
    name: 'Robin Petrus',
    ico: '24961175',
    address: 'Slancova 1258/10, 182 00 Praha 8 – Kobylisy',
    // Ověř s účetní. Od toho se odvíjí věta o DPH v patičce a podmínkách.
    vatPayer: false,
    registryNote:
      'Fyzická osoba zapsaná v živnostenském rejstříku vedeném Úřadem městské části Praha 8.',
  },

  // Produkt, který je na hlavní stránce.
  featuredProductSlug: 'my-dva',

  shipping: {
    // Doprava zdarma od určité ceny košíku (např. 800). null = vypnuto.
    // Produkt s freeShipping: true má dopravu zdarma vždy.
    freeFromCzk: null,
    methods: [
      {
        id: 'alzabox',
        name: 'AlzaBox',
        // Cena za odeslání soukromého balíku přes AlzaBox. Ověř a uprav.
        priceCzk: 54,
        requiresPickupPoint: true,
        pickupProvider: 'alzabox',
      },
      {
        id: 'packeta-point',
        name: 'Zásilkovna – výdejní místo nebo Z-BOX',
        // Ceny ověř v aplikaci/ceníku Zásilkovny a uprav.
        priceCzk: 89,
        requiresPickupPoint: true,
      },
      {
        id: 'packeta-home',
        name: 'Zásilkovna – doručení na adresu',
        priceCzk: 129,
        requiresPickupPoint: false,
      },
    ],
  },

  payments: {
    // 'manual' = objednávka + QR platba převodem
    // 'stripe' = platba kartou přes Stripe Checkout (viz README, kapitola Stripe)
    mode: 'manual',
    bank: {
      // IBAN bez mezer, např. 'CZ6508000000192000145399'. Bez něj se QR kód nezobrazí.
      iban: 'CZ6055000000000090122027',
      // Číslo účtu, jak ho uvidí zákazník, např. '19-2000145399/0800'.
      accountDisplay: '90122027/5500',
    },
    // Splatnost převodu ve dnech.
    dueDays: 5,
  },

  // Po kontrole právních textů přepni na false.
  legalDraft: true,
};

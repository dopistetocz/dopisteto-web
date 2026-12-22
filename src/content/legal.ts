import { site } from '../data/site';

/**
 * PRÁVNÍ TEXTY – ŠABLONA
 * Texty jsou pracovní výchozí verze. Před spuštěním ostrého prodeje je nech
 * zkontrolovat (právník / účetní) a pak v src/data/site.ts přepni legalDraft na false.
 */

export interface LegalDoc {
  slug: string;
  title: string;
  sections: { heading: string; body: string[] }[];
}

const { seller, contact, brand, payments } = site;
const sellerLine = `${seller.name}, IČO ${seller.ico}, se sídlem ${seller.address}`;

export const legalDocs: LegalDoc[] = [
  {
    slug: 'obchodni-podminky',
    title: 'Obchodní podmínky',
    sections: [
      {
        heading: 'Kdo prodává',
        body: [
          `Prodávajícím je ${sellerLine}. ${seller.registryNote} ${seller.vatPayer ? 'Prodávající je plátce DPH.' : 'Prodávající není plátce DPH.'}`,
          `Kontakt: ${contact.email}.`,
        ],
      },
      {
        heading: 'Objednávka a uzavření smlouvy',
        body: [
          `Objednávku odešlete formulářem na webu ${brand.name}. Kupní smlouva vzniká ve chvíli, kdy vám e-mailem potvrdíme její přijetí.`,
          'Ceny jsou konečné a uvedené v českých korunách. Cenu dopravy vidíte před odesláním objednávky.',
        ],
      },
      {
        heading: 'Platba',
        body: [
          `Platit lze bankovním převodem (QR platba) nebo kartou online, podle toho, co nabízí objednávkový formulář. Převod je splatný do ${payments.dueDays} dnů od objednávky; neuhrazenou objednávku poté zrušíme.`,
        ],
      },
      {
        heading: 'Doprava',
        body: [
          'Zboží doručujeme do AlzaBoxu, přes Zásilkovnu na výdejní místo, do Z-BOXu nebo na adresu v České republice. Odesíláme do dvou pracovních dnů od přijetí platby.',
        ],
      },
      {
        heading: 'Odstoupení od smlouvy',
        body: [
          'Jako spotřebitel můžete od smlouvy odstoupit do 14 dnů od převzetí zboží bez udání důvodu. Stačí nám to napsat e-mailem a zboží nepoškozené a nepopsané poslat zpět na adresu sídla. Náklady na vrácení zboží (poštovné) nesete vy.',
          'Peníze včetně ceny nejlevnější nabízené dopravy vrátíme do 14 dnů od odstoupení, nejdříve však po vrácení zboží nebo prokázání jeho odeslání.',
        ],
      },
      {
        heading: 'Řešení sporů',
        body: [
          'Spotřebitel se může obrátit na Českou obchodní inspekci (www.coi.cz), která řeší spotřebitelské spory mimosoudně.',
        ],
      },
    ],
  },
  {
    slug: 'reklamace',
    title: 'Reklamace',
    sections: [
      {
        heading: 'Práva z vadného plnění',
        body: [
          'Za vady, které má zboží při převzetí, odpovídáme podle občanského zákoníku. Vadu můžete jako spotřebitel vytknout do dvou let od převzetí.',
        ],
      },
      {
        heading: 'Jak reklamovat',
        body: [
          `Napište na ${contact.email}, uveďte číslo objednávky, popište vadu a přiložte fotku. Domluvíme se, jestli pošleme nový kus, nebo vrátíme peníze.`,
          'Reklamaci vyřídíme co nejdřív, nejpozději do 30 dnů od jejího uplatnění.',
        ],
      },
    ],
  },
  {
    slug: 'ochrana-osobnich-udaju',
    title: 'Ochrana osobních údajů',
    sections: [
      {
        heading: 'Správce údajů',
        body: [`Správcem osobních údajů je ${sellerLine}. Kontakt: ${contact.email}.`],
      },
      {
        heading: 'Jaké údaje zpracováváme a proč',
        body: [
          'Jméno, e-mail, telefon a doručovací adresu nebo výdejní místo zpracováváme kvůli vyřízení objednávky a doručení. Údaje o objednávce uchováváme po dobu, kterou ukládají účetní a daňové předpisy.',
        ],
      },
      {
        heading: 'Komu údaje předáváme',
        body: [
          'Dopravci (Alza.cz, Zásilkovna), poskytovateli platební brány (Stripe, pokud platíte kartou), službě pro odesílání e-mailů (Resend) a provozovateli hostingu (Cloudflare).',
        ],
      },
      {
        heading: 'Vaše práva',
        body: [
          'Máte právo na přístup k údajům, jejich opravu, výmaz, omezení zpracování a přenositelnost a právo podat stížnost u Úřadu pro ochranu osobních údajů (www.uoou.cz).',
        ],
      },
      {
        heading: 'Cookies a úložiště prohlížeče',
        body: [
          'Web nepoužívá sledovací cookies. Obsah košíku se ukládá jen ve vašem prohlížeči.',
        ],
      },
    ],
  },
];

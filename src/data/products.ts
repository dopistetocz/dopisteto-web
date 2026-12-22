import type { Product } from '../lib/types.js';

/**
 * KATALOG PRODUKTŮ
 *
 * Nový deník = nový objekt v tomto poli. Stránka produktu (/denik/<slug>),
 * karta v edici, košík i objednávka vzniknou samy.
 *
 * Nejčastější úpravy:
 *  - cena:            priceCzk
 *  - doprava zdarma:  freeShipping: true / false
 *  - sleva:           compareAtPriceCzk (původní cena, zobrazí se přeškrtnutá)
 *  - prodej:          status: 'available' | 'coming-soon' | 'sold-out'
 *  - barvy obálky:    variants[].colors (přebarví celý web)
 *  - fotky:           variants[].images – soubory nahraj do public/images/
 */
export const products: Product[] = [
  {
    slug: 'my-dva',
    name: 'My dva',
    kicker: 'Deník pro dva',
    tagline: '50 rande, na která si za deset let ještě vzpomenete.',
    volume: 1,
    status: 'available',
    // První edice za zaváděcí cenu. Po vyprodání vrať na 499 a smaž compareAtPriceCzk.
    priceCzk: 299,
    compareAtPriceCzk: 499,
    freeShipping: false,
    description:
      'Tištěný deník s padesáti výzvami na rande. Vyberete si jedno, vyrazíte, večer ho zapíšete a na pravou stranu nalepíte fotku.',
    specs: [
      { label: 'Edice', value: 'První edice, limitovaný počet kusů' },
      { label: 'Rozsah', value: '118 stran' },
      { label: 'Formát', value: 'A5' },
      { label: 'Papír', value: 'krémový' },
      { label: 'Obsah', value: '50 rande v 5 kapitolách' },
      { label: 'Fotky', value: 'místo na Instax, Polaroid i klasickou fotku' },
    ],
    howTo: [
      { title: 'Vyberte si rande', text: 'Pořadí je na vás, kapitoly na sebe nenavazují.' },
      { title: 'Vyrazte', text: 'Telefon nechte v kapse, dokud zrovna nefotíte.' },
      {
        title: 'Zapište to ještě ten večer',
        text: 'Datum, místo, o čem to bylo a nejlepší moment. Pak vybarvěte hvězdičky.',
      },
      { title: 'Nalepte fotku', text: 'Pravá strana každé dvoustrany patří jedné fotce z toho dne.' },
    ],
    preview: {
      unitLabel: 'Rande',
      total: 50,
      notesLabel: 'O čem to bylo & nejlepší moment',
      photoHint: 'Sem nalepte Instax, Polaroid nebo klasickou fotku z tohoto rande.',
      // samplePhoto: '/images/my-dva/ukazka.jpg',
      chapters: [
        {
          name: 'Zadarmo',
          intro: 'Na dobré rande nepotřebujete peněženku. Deset výzev stojí jen čas a trochu odvahy.',
          sample: {
            number: 1,
            title: 'Východ slunce pro dva',
            task: 'Nastavte si budík na nelidskou hodinu, vylezte na nejbližší kopec a počkejte si na východ slunce. Termosku s sebou.',
          },
        },
        {
          name: 'Gastro',
          intro: 'Tady se jí, vaří a hlavně ochutnává. Hlad vezměte s sebou.',
          sample: {
            number: 11,
            title: 'Večeře za dvě stovky',
            task: 'Každý má 200 Kč a dvacet minut v obchodě. Z toho, co koupíte, uvaříte společně tříchodovou večeři.',
          },
        },
        {
          name: 'Adrenalin a sport',
          intro: 'Deset rande, po kterých vás budou bolet nohy, ruce nebo břicho od smíchu.',
          sample: {
            number: 21,
            title: 'Souboj na okruhu',
            task: 'Zajeďte si motokáry a vsaďte se o nejrychlejší kolo. Poražený platí večeři.',
          },
        },
        {
          name: 'Noční město',
          intro: 'Po setmění vypadá město jinak. Všechny výzvy zvládnete i bez kapky alkoholu.',
          sample: {
            number: 31,
            title: 'Noční linka',
            task: 'Nasedněte po půlnoci na noční tramvaj a vystupte na zastávce, kde jste nikdy nebyli. Cestu domů hledejte až tam.',
          },
        },
        {
          name: 'Mimo komfortní zónu',
          intro: 'Poslední kapitola je nejtěžší, a to schválně. Nikdo se neposmívá, smějete se oba.',
          sample: {
            number: 44,
            title: 'Oblékni mě',
            task: 'V obchodě nebo v sekáči vyberte tomu druhému outfit, který by si sám nikdy nevzal. Musí v něm vydržet celý večer.',
          },
        },
      ],
    },
    variants: [
      {
        id: 'vinova',
        name: 'Vínová',
        colors: { paper: '#F4EEE3', accent: '#8E2A1F', ink: '#2A211C' },
        images: [
          '/images/my-dva/vinova-1.jpg',
          '/images/my-dva/vinova-2.jpg',
          '/images/my-dva/vinova-3.jpg',
          '/images/my-dva/vinova-4.jpg',
        ],
        inStock: true,
      },
      // Další barvy (lesní zelená, půlnoční modrá, pudrová růže) přidej sem, až budou v tisku.
    ],
    faq: [
      {
        q: 'Jak dlouho trvá doručení?',
        a: 'Deník odesíláme přes Zásilkovnu do dvou pracovních dnů od přijetí platby. Na výdejním místě nebo v Z-BOXu bývá obvykle další pracovní den.',
      },
      {
        q: 'Hodí se deník i pro páry, které nepijí alkohol?',
        a: 'Ano. Všech 50 rande jde zvládnout bez alkoholu, včetně kapitoly Noční město.',
      },
      {
        q: 'Jaké fotky se do deníku vejdou?',
        a: 'Pravá strana každé dvoustrany je volná pro jednu fotku: Instax, Polaroid nebo klasickou vyvolanou fotku.',
      },
      {
        q: 'Musíme rande plnit popořadě?',
        a: 'Ne. Kapitoly na sebe nenavazují, vyberte si podle nálady, počasí a peněženky.',
      },
      {
        q: 'Můžu deník vrátit?',
        a: 'Nepopsaný deník můžete vrátit do 14 dnů od převzetí bez udání důvodu. Postup najdete v obchodních podmínkách.',
      },
    ],
  },

  // ---------- Připravované svazky (ukázka, jak přidat další deník) ----------
  {
    slug: '50-destinaci',
    name: '50 destinací',
    kicker: 'Cestovatelský deník',
    tagline: 'Padesát míst, která stojí za cestu i za zápis.',
    volume: 2,
    status: 'coming-soon',
    priceCzk: 499,
    freeShipping: true,
    description: 'Cestovatelský deník s místem na zápisky, mapy a fotky z cest.',
    specs: [],
    howTo: [],
    variants: [
      {
        id: 'lesni',
        name: 'Lesní zelená',
        colors: { paper: '#F1EEE4', accent: '#2F4A3A', ink: '#1F2420' },
        images: [],
        inStock: false,
      },
    ],
    faq: [],
  },
  {
    slug: 'denik-discipliny',
    name: 'Deník disciplíny',
    kicker: 'Deník návyků',
    tagline: 'Jeden den, jedna strana, žádné výmluvy.',
    volume: 3,
    status: 'coming-soon',
    priceCzk: 499,
    freeShipping: true,
    description: 'Deník pro každodenní zápis návyků a pokroku.',
    specs: [],
    howTo: [],
    variants: [
      {
        id: 'grafit',
        name: 'Grafitová',
        colors: { paper: '#EFEEEA', accent: '#2B2B2B', ink: '#1C1C1C' },
        images: [],
        inStock: false,
      },
    ],
    faq: [],
  },
];

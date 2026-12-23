// Sdílené typy pro web (src/) i serverové funkce (api/).

export type PaymentMode = 'manual' | 'stripe';
export type ProductStatus = 'available' | 'coming-soon' | 'sold-out';

/** Tři barvy, ze kterých se odvodí celý vzhled webu pro danou variantu. */
export interface ThemeColors {
  paper: string;
  accent: string;
  ink: string;
}

export interface Variant {
  id: string;
  name: string;
  colors: ThemeColors;
  /** Cesty k fotkám v /public, např. '/images/my-dva/vinova-1.jpg'. Prázdné = vykreslí se náhled obálky. */
  images: string[];
  inStock: boolean;
}

export interface Challenge {
  number: number;
  title: string;
  task: string;
}

export interface Chapter {
  name: string;
  intro: string;
  /** Jedna ukázková výzva, která se zobrazí v interaktivním náhledu. */
  sample: Challenge;
}

export interface ProductPreview {
  /** Popisek jednotky v záhlaví strany: „Rande 1 / 50“. */
  unitLabel: string;
  total: number;
  notesLabel: string;
  photoHint: string;
  /** Volitelná ukázková fotka do rámečku, např. '/images/my-dva/ukazka.jpg'. */
  samplePhoto?: string;
  chapters: Chapter[];
}

export interface Product {
  slug: string;
  name: string;
  /** Malý řádek nad názvem na obálce: „Deník pro dva“. */
  kicker: string;
  tagline: string;
  volume: number;
  status: ProductStatus;
  priceCzk: number;
  /** Původní cena – zobrazí se přeškrtnutá. */
  compareAtPriceCzk?: number;
  /** true = objednávka s tímto produktem má dopravu zdarma. */
  freeShipping: boolean;
  description: string;
  specs: { label: string; value: string }[];
  howTo: { title: string; text: string }[];
  preview?: ProductPreview;
  variants: Variant[];
  faq: { q: string; a: string }[];
}

export interface ShippingMethod {
  id: string;
  name: string;
  priceCzk: number;
  /** true = zákazník vybírá výdejní místo, false = vyplňuje adresu. */
  requiresPickupPoint: boolean;
  /** Kdo výdejní místo provozuje. Zásilkovna má widget s mapou, AlzaBox se zadává textem. */
  pickupProvider?: 'packeta' | 'alzabox';
}

export interface SiteConfig {
  brand: { name: string; claim: string; url: string };
  contact: { email: string; instagram?: string };
  seller: {
    name: string;
    ico: string;
    address: string;
    vatPayer: boolean;
    registryNote: string;
  };
  featuredProductSlug: string;
  shipping: {
    /** Doprava zdarma od této ceny košíku. null = vypnuto. */
    freeFromCzk: number | null;
    methods: ShippingMethod[];
  };
  payments: {
    mode: PaymentMode;
    bank: { iban: string; accountDisplay: string };
    dueDays: number;
  };
  /** true = na právních stránkách se zobrazí upozornění „pracovní verze“. */
  legalDraft: boolean;
}

// ---------- Košík a objednávka ----------

export interface CartItem {
  slug: string;
  variantId: string;
  qty: number;
}

export interface OrderLine extends CartItem {
  name: string;
  variantName: string;
  unitPriceCzk: number;
  lineTotalCzk: number;
}

export interface Totals {
  subtotalCzk: number;
  shippingCzk: number;
  totalCzk: number;
  freeShipping: boolean;
}

export interface OrderInput {
  items: CartItem[];
  customer: {
    name: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    zip: string;
  };
  shippingMethodId: string;
  pickupPoint?: { id: string; name: string };
  note: string;
  termsAccepted: boolean;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  input: OrderInput;
  lines: OrderLine[];
  totals: Totals;
  paymentMode: PaymentMode;
  paid: boolean;
}

/** Co si prohlížeč uloží po odeslání objednávky pro stránku „Děkujeme“. */
export interface OrderConfirmation {
  orderNumber: string;
  totalCzk: number;
  spayd: string | null;
  emailSent: boolean;
}

export type CategorySlug = "citrus" | "tropical" | "boise" | "gourmand";

/** Famille de goût (citrus, tropical, boisé, gourmand) */
export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  emoji: string;
  tagline: string;
  description: string;
  accent: string;
  image: string;
}

export interface Variant {
  /** Nom de la nomenclature BLENDIT (L'Essai, Ta Recette…) */
  name: string;
  /** Grammage en grammes */
  grams: number;
  /** Prix TTC en euros */
  price: number;
  note?: string;
  best?: boolean;
}

export interface Terpene {
  name: string;
  note: string;
}

/** Une fleur = un bac au comptoir. 9 variétés, toutes Jungle Grower. */
export interface Product {
  slug: string;
  name: string;
  emoji: string;
  subtitle: string;
  category: CategorySlug;
  /** Profil affiché (ex: "Citrus · Vif") */
  flavor: string;
  culture: string;
  origin: string;
  /** Génétique d'origine US cultivée en France */
  usGenetics: boolean;
  /** Fleur indoor premium — upgrade +2€/g dans les blends */
  indoor: boolean;
  aromas: string[];
  terpenes: Terpene[];
  description: string;
  /** Description officielle du producteur Jungle Grower */
  growerNote: string;
  usage: string[];
  /** Sachets 100% cette variété, à la nomenclature de la gamme */
  variants: Variant[];
  /** Photos fond blanc du producteur — 3 angles */
  images: string[];
  badges: string[];
  featured?: boolean;
  stock: "en-stock" | "stock-faible" | "epuise";
  rating: number;
  reviewCount: number;
}

/** Format pré-roll — roulé devant toi, Solo (1 fleur) ou Duo (2 fleurs) */
export interface PrerollFormat {
  slug: string;
  name: string;
  grams: number;
  solo: number;
  duo: number;
  best?: boolean;
}

/** Format sachet — entier ou émietté, blend perso jusqu'à 4 fleurs */
export interface SachetFormat {
  slug: string;
  name: string;
  grams: number;
  price: number;
  note: string;
  best?: boolean;
}

/** Box — tout inclus, le cadeau parfait */
export interface Box {
  slug: string;
  name: string;
  price: number;
  tagline: string;
  description: string;
  contents: string[];
  image: string;
  best?: boolean;
}

/** Blend Signature — les « Big Mac » de BLENDIT */
export interface SignatureBlend {
  slug: string;
  name: string;
  composition: { productSlug: string; percent: number }[];
  flavor: string;
  flavorEmoji: string;
  flavorColor: string;
  stripe: { color: string; width: number }[];
  /** Prix « dès » = format Le Shot */
  fromPrice: number;
  pitch: string;
}

export interface Review {
  ref: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  text: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  category: string;
  image: string;
  body: { heading?: string; paragraphs: string[] }[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category: "produits" | "commande" | "livraison" | "legal";
}

/** Ligne de panier auto-portante — produit du catalogue, blend composé, box… */
export interface CartLine {
  /** Clé unique de fusion (slug+format, ou id de blend composé) */
  key: string;
  name: string;
  detail: string;
  image: string;
  unitPrice: number;
  quantity: number;
}

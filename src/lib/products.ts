import type { Category, PrerollFormat, Product, SachetFormat } from "./types";

/**
 * Source officielle : BLENDIT — Dossier Investisseur 2025/2026 (section Gamme + Sourcing).
 * 9 variétés, toutes cultivées par Jungle Grower (AB Bio, Rhône-Alpes).
 * Descriptions producteur : fiches officielles jungle-grower.com.
 * Nomenclature et prix : la gamme BLENDIT (Pré-Rolls · Sachets · Boxes).
 */

/* ─────────────────────────── LA GAMME ─────────────────────────── */

/** Pré-rolls roulés devant toi — Solo (1 fleur) ou Duo (2 fleurs) */
export const PREROLLS: PrerollFormat[] = [
  { slug: "le-shot", name: "Le Shot", grams: 0.5, solo: 4, duo: 7 },
  { slug: "le-simple", name: "Le Simple", grams: 1, solo: 7, duo: 12, best: true },
  { slug: "le-double", name: "Le Double", grams: 1.5, solo: 10, duo: 17 },
  { slug: "le-grand", name: "Le Grand", grams: 2, solo: 13, duo: 22 },
];

/** Sachets entiers ou émiettés — blend perso jusqu'à 4 fleurs */
export const SACHETS: SachetFormat[] = [
  { slug: "l-essai", name: "L'Essai", grams: 2, price: 8, note: "tester avant de choisir" },
  { slug: "ta-recette", name: "Ta Recette", grams: 5, price: 18, note: "ton blend à toi", best: true },
  { slug: "le-mois", name: "Le Mois", grams: 10, price: 32, note: "t'as trouvé ton truc" },
  { slug: "le-stock", name: "Le Stock", grams: 20, price: 58, note: "tu assumes" },
];

/** Upgrade Indoor Bio (Bruce Banner) : +2 € par roll / par gramme */
export const INDOOR_UPGRADE = 2;

const SACHET_VARIANTS = SACHETS.map((s) => ({
  name: s.name,
  grams: s.grams,
  price: s.price,
  note: s.note,
  best: s.best,
}));

/** Sachets Bruce Banner Indoor : prix gamme + upgrade indoor 2 €/g */
const SACHET_VARIANTS_INDOOR = SACHETS.map((s) => ({
  name: s.name,
  grams: s.grams,
  price: s.price + s.grams * INDOOR_UPGRADE,
  note: s.note,
  best: s.best,
}));

/* ─────────────────────────── LES FAMILLES ─────────────────────────── */

export const categories: Category[] = [
  {
    slug: "citrus",
    name: "Citrus",
    shortName: "Citrus",
    emoji: "🍋",
    tagline: "Vif et pétillant, facile à aimer.",
    description:
      "Citron frais, orange mûre, zeste : des profils légers et lumineux. Le choix idéal si tu débutes ou si tu aimes les goûts francs, faciles à vivre au quotidien.",
    accent: "#C9A227",
    image: "/360/lemon-haze-og/f00.webp",
  },
  {
    slug: "tropical",
    name: "Tropical & Fruité",
    shortName: "Tropical",
    emoji: "🍍",
    tagline: "Fruits exotiques, soleil garanti.",
    description:
      "Ananas, cerise noire, banane mûre, baies : des profils fruités et gourmands. Pour ceux qui veulent de la douceur et du soleil dans leur blend.",
    accent: "#C47A4A",
    image: "/360/cherry-x-banana/f00.webp",
  },
  {
    slug: "boise",
    name: "Boisé & Terreux",
    shortName: "Boisé",
    emoji: "🌲",
    tagline: "Profond, terreux, plein de caractère.",
    description:
      "Pin, sous-bois, résine, notes de fuel : les grands classiques costauds (OG, Gorilla Glue). Parfaits pour les fins de journée et les amateurs de profils affirmés.",
    accent: "#5A8A5A",
    image: "/360/og-kush/f00.webp",
  },
  {
    slug: "gourmand",
    name: "Gourmand & Premium",
    shortName: "Gourmand",
    emoji: "☕",
    tagline: "Dessert, café — le plus riche du catalogue.",
    description:
      "Cookies, fruits rouges, notes de café et notre indoor premium. Le choix des connaisseurs qui veulent ce qu'il y a de plus riche et de plus intense.",
    accent: "#8B6CB5",
    image: "/360/bruce-banner/f00.webp",
  },
];

/* ─────────────────────────── LES 9 BACS ─────────────────────────── */

export const products: Product[] = [
  {
    slug: "lemon-haze-og",
    name: "Lemon Haze OG",
    emoji: "🍋",
    subtitle: "GlassHouse Premium · Le pilier citron",
    category: "citrus",
    flavor: "Citrus · Vif",
    culture: "GlassHouse Premium",
    origin: "Rhône-Alpes, France",
    usGenetics: false,
    indoor: false,
    aromas: ["Citron frais", "Zeste acide", "Terre OG"],
    terpenes: [
      { name: "Limonène", note: "concentration naturelle élevée — l'éclat" },
      { name: "Myrcène", note: "le fond terreux de l'héritage OG" },
    ],
    description:
      "Notre fleur citron la plus populaire, et la base du Citrus comme du Zeste. Une structure florale rigide, un profil explosif où l'acidité du citron frais fusionne avec les notes terreuses de l'OG. Si tu ne sais pas par où commencer, commence ici.",
    growerNote:
      "Cette sélection Glasshouse se distingue par une concentration naturelle élevée en limonène, offrant une structure florale rigide et un profil terpénique explosif où l'acidité du citron frais fusionne avec les notes organiques et terreuses de l'héritage OG.",
    usage: [
      "En blend : la base de la moitié des recettes de la maison.",
      "En infusion : citron + thé vert, l'accord évident.",
      "En vaporisation : 165–185 °C, le limonène s'exprime tôt.",
    ],
    variants: SACHET_VARIANTS,
    images: ["/360/lemon-haze-og/f00.webp", "/360/lemon-haze-og/f06.webp", "/360/lemon-haze-og/f12.webp"],
    badges: ["Best-seller", "Base du Citrus"],
    featured: true,
    stock: "en-stock",
    rating: 4.9,
    reviewCount: 214,
  },
  {
    slug: "orange-bud",
    name: "Orange Bud",
    emoji: "🍊",
    subtitle: "Génétique US · L'orange assumée",
    category: "citrus",
    flavor: "Citrus · Fruité",
    culture: "GreenHouse",
    origin: "Rhône-Alpes, France",
    usGenetics: true,
    indoor: false,
    aromas: ["Orange mûre", "Mandarine", "Miel"],
    terpenes: [
      { name: "Limonène", note: "version orange, plus ronde" },
      { name: "Valencène", note: "le zeste d'agrume mûr" },
    ],
    description:
      "Des pistils orangés qui lui donnent un des plus beaux visuels des bacs, et un nez d'orange mûre qui tient ses promesses. C'est l'autre moitié du Citrus — la douceur qui répond à l'acidité de la Lemon Haze OG.",
    growerNote:
      "Génétique américaine cultivée en France par Jungle Grower, certification AB Bio, fleurs 100 % naturelles.",
    usage: [
      "En blend : la touche sucrée d'un blend agrumes — 50 % du Citrus.",
      "En infusion : accord évident avec un thé noir.",
      "En vaporisation : 165–180 °C, l'orange sort tôt.",
    ],
    variants: SACHET_VARIANTS,
    images: ["/360/tangie-dream/f00.webp", "/360/tangie-dream/f06.webp", "/360/tangie-dream/f12.webp"],
    badges: ["Génétique US", "Moitié du Citrus"],
    stock: "en-stock",
    rating: 4.7,
    reviewCount: 96,
  },
  {
    slug: "og-kush",
    name: "OG Kush",
    emoji: "🌸",
    subtitle: "GreenHouse · La légende West Coast",
    category: "boise",
    flavor: "Boisé · Fuel",
    culture: "GreenHouse",
    origin: "Rhône-Alpes, France",
    usGenetics: false,
    indoor: false,
    aromas: ["Fuel", "Citron boisé", "Résine"],
    terpenes: [
      { name: "Caryophyllène", note: "le poivré qui signe une OG" },
      { name: "Myrcène", note: "la structure" },
    ],
    description:
      "La légende de la West Coast, enracinée dans les amendements organiques de Jungle Grower. Des buds à la structure typique, imprégnés de terpènes puissants aux effluves de fuel et de citron boisé. Séchée lentement, tête en bas — l'expérience brute, sans artifice.",
    growerNote:
      "Cultivée à l'abri de nos tunnels dans un écosystème maîtrisé, cette légende de la West Coast s'enracine dans nos amendements organiques pour restituer sa force originelle. Un séchage lent tête en bas assure une préservation optimale de ses terpènes.",
    usage: [
      "En blend : la colonne vertébrale du Fumé et du Zeste.",
      "En infusion : profil boisé, parfait avec un rooibos.",
      "En vaporisation : 170–190 °C pour le caryophyllène.",
    ],
    variants: SACHET_VARIANTS,
    images: ["/360/og-kush/f00.webp", "/360/og-kush/f06.webp", "/360/og-kush/f12.webp"],
    badges: ["L'indétrônable"],
    featured: true,
    stock: "en-stock",
    rating: 4.8,
    reviewCount: 187,
  },
  {
    slug: "gorilla-glue",
    name: "Gorilla Glue",
    emoji: "🌿",
    subtitle: "GreenHouse · Trichomes collants",
    category: "boise",
    flavor: "Boisé · Terreux",
    culture: "GreenHouse",
    origin: "Rhône-Alpes, France",
    usGenetics: false,
    indoor: false,
    aromas: ["Terre humide", "Pin", "Chocolat"],
    terpenes: [
      { name: "Caryophyllène", note: "la profondeur épicée" },
      { name: "Humulène", note: "l'amertume noble" },
    ],
    description:
      "Fidèle à sa réputation : des fleurs denses, chargées de trichomes si collants qu'ils ont donné son nom à la variété. Terre humide, pin, et cette nuance chocolatée qui surprend tout le monde à la première ouverture du bac.",
    growerNote:
      "Cette génétique robuste s'épanouit pleinement dans nos GreenHouse, développant des fleurs denses et chargées de trichomes collants, avec un profil terpénique brut qui libère des arômes puissants de terre humide, de pin et de nuances chocolatées.",
    usage: [
      "En blend : la profondeur du Fumé et du Zeste.",
      "En infusion : le chocolaté passe très bien le soir.",
      "En vaporisation : 175–195 °C.",
    ],
    variants: SACHET_VARIANTS,
    images: ["/360/gorilla-glue/f00.webp", "/360/gorilla-glue/f06.webp", "/360/gorilla-glue/f12.webp"],
    badges: ["Trichomes XXL"],
    stock: "en-stock",
    rating: 4.7,
    reviewCount: 132,
  },
  {
    slug: "purple-haze",
    name: "Purple Haze",
    emoji: "🍇",
    subtitle: "GlassHouse Lampes · Génétique US",
    category: "tropical",
    flavor: "Fruité · Intense",
    culture: "GlassHouse sous lampes",
    origin: "Rhône-Alpes, France",
    usGenetics: false,
    indoor: false,
    aromas: ["Myrtille", "Violette", "Baies noires"],
    terpenes: [
      { name: "Terpinolène", note: "le floral inattendu" },
      { name: "Myrcène", note: "la rondeur" },
    ],
    description:
      "L'iconique, cultivée sous assistance lumineuse : des têtes extrêmement compactes, un fruité intense, une qualité au-dessus de la Haze classique. Le bac que tout le monde photographie — et le quart le plus coloré de l'Exotique.",
    growerNote:
      "Issue de nos cultures en Glasshouse sous assistance lumineuse, cette génétique iconique se distingue par des têtes extrêmement compactes et un profil aromatique intensément fruité, offrant une qualité supérieure à la Haze classique.",
    usage: [
      "En blend : 25 % de l'Exotique — la touche florale.",
      "En infusion : sublime avec un earl grey.",
      "En vaporisation : 165–185 °C.",
    ],
    variants: SACHET_VARIANTS,
    images: ["/360/purple-haze/f00.webp", "/360/purple-haze/f06.webp", "/360/purple-haze/f12.webp"],
    badges: ["Coup de cœur", "Têtes compactes"],
    featured: true,
    stock: "en-stock",
    rating: 4.8,
    reviewCount: 158,
  },
  {
    slug: "hawaiian-haze",
    name: "Hawaiian Haze",
    emoji: "🍍",
    subtitle: "GlassHouse · Génétique US tropicale",
    category: "tropical",
    flavor: "Tropical · Solaire",
    culture: "GlassHouse Classic",
    origin: "Rhône-Alpes, France",
    usGenetics: true,
    indoor: false,
    aromas: ["Ananas mûr", "Mangue sauvage", "Fleur de tiaré"],
    terpenes: [
      { name: "Ocimène", note: "le tropical assumé" },
      { name: "Limonène", note: "l'acidité de l'ananas" },
    ],
    description:
      "Le savoir-faire américain cultivé en Rhône-Alpes : des fleurs magnifiques et aérées, dominées par l'ananas mûr et la mangue sauvage. Tu fermes les yeux, tu sens, et il fait 28 degrés quelque part. Un tiers de l'Exotique.",
    growerNote:
      "Cette génétique tropicale exprime tout le savoir-faire américain à travers des fleurs magnifiques et aérées, portées par un profil terpénique exotique où les notes d'ananas mûr et de mangue sauvage dominent pour une expérience organoleptique solaire.",
    usage: [
      "En blend : 35 % de l'Exotique — le soleil.",
      "En infusion : glacée, avec un jus d'ananas. Merci après.",
      "En vaporisation : 160–175 °C, le tropical d'abord.",
    ],
    variants: SACHET_VARIANTS,
    images: ["/360/hawaiian-haze/f00.webp", "/360/hawaiian-haze/f06.webp", "/360/hawaiian-haze/f12.webp"],
    badges: ["Génétique US", "Tropical"],
    stock: "en-stock",
    rating: 4.8,
    reviewCount: 104,
  },
  {
    slug: "cherry-banana",
    name: "Cherry & Banana",
    emoji: "🍒",
    subtitle: "GlassHouse Premium · Le profil rare",
    category: "tropical",
    flavor: "Fruité · Crémeux",
    culture: "GlassHouse Premium",
    origin: "Rhône-Alpes, France",
    usGenetics: true,
    indoor: false,
    aromas: ["Cerise noire", "Banane mûre", "Crème"],
    terpenes: [
      { name: "Ocimène", note: "le fruité exubérant" },
      { name: "Linalol", note: "la rondeur crémeuse" },
    ],
    description:
      "Une des sélections américaines les plus pointues du producteur : l'acidité de la cerise noire fusionne avec les notes crémeuses de la banane mûre. Un profil qu'on ne croise nulle part ailleurs — et la tête d'affiche de l'Exotique.",
    growerNote:
      "Issue de nos sélections américaines les plus pointues, cette génétique Glasshouse se démarque par un profil terpénique rare, fusionnant l'acidité des anthocyanes de la cerise noire avec les notes crémeuses et sucrées de la banane mûre pour un rendu organoleptique exceptionnel.",
    usage: [
      "En blend : 40 % de l'Exotique — la signature.",
      "En infusion : étonnante dans un chocolat chaud.",
      "En vaporisation : 160–175 °C pour garder le fruité.",
    ],
    variants: SACHET_VARIANTS,
    images: ["/360/cherry-x-banana/f00.webp", "/360/cherry-x-banana/f06.webp", "/360/cherry-x-banana/f12.webp"],
    badges: ["Génétique US", "Profil rare"],
    featured: true,
    stock: "en-stock",
    rating: 4.9,
    reviewCount: 87,
  },
  {
    slug: "girl-scout-cookies",
    name: "Girl Scout Cookies",
    emoji: "🍪",
    subtitle: "GlassHouse Premium · L'icône californienne",
    category: "gourmand",
    flavor: "Gourmand · Épicé",
    culture: "GlassHouse Premium (2 500 m²)",
    origin: "Rhône-Alpes, France",
    usGenetics: true,
    indoor: false,
    aromas: ["Pâte à cookie", "Épices douces", "Menthe poivrée"],
    terpenes: [
      { name: "Caryophyllène", note: "l'épice sous le sucre" },
      { name: "Limonène", note: "la fraîcheur en finale" },
    ],
    description:
      "L'icône californienne dans un phénotype d'exception : des fleurs denses où les terpènes sucrés et épicés s'entrelacent. C'est la moitié gourmande du Moka — et la fleur que les 20-35 ans demandent par son petit nom.",
    growerNote:
      "Issue de nos GlassHouse de 2500 m², cette icône californienne exprime un phénotype d'exception où les terpènes sucrés et épicés s'entrelacent sur des fleurs denses, témoignant d'une génétique pure et d'un savoir-faire de producteur sans compromis.",
    usage: [
      "En blend : 45 % du Moka — le dessert.",
      "En infusion : dessert liquide, littéralement.",
      "En vaporisation : 160–180 °C pour le profil pâtissier.",
    ],
    variants: SACHET_VARIANTS,
    images: ["/360/girl-scoot-cookies/f00.webp", "/360/girl-scoot-cookies/f06.webp", "/360/girl-scoot-cookies/f12.webp"],
    badges: ["Génétique US", "Icône"],
    stock: "en-stock",
    rating: 4.8,
    reviewCount: 121,
  },
  {
    slug: "bruce-banner",
    name: "Bruce Banner",
    emoji: "☕",
    subtitle: "Indoor Bio · Le premium absolu",
    category: "gourmand",
    flavor: "Premium · Complexe",
    culture: "Indoor Bio",
    origin: "Rhône-Alpes, France",
    usGenetics: true,
    indoor: true,
    aromas: ["Diesel doux", "Fruits rouges", "Terre riche"],
    terpenes: [
      { name: "Myrcène", note: "le muscle" },
      { name: "Limonène", note: "l'éclat des fruits rouges" },
    ],
    description:
      "Le croisement iconique entre une OG Kush et une Strawberry Diesel, cultivé en indoor bio : des fleurs denses et résineuses, un profil complexe entre terre, diesel et petits fruits rouges. C'est l'upgrade indoor de la gamme (+2 € par roll ou par gramme) — et le cœur du Moka.",
    growerNote:
      "Directement issue de nos cultures Indoor, ce croisement iconique entre une OG Kush et une Strawberry Diesel développe des fleurs denses et résineuses aux notes complexes de terre, de diesel et de petits fruits rouges.",
    usage: [
      "En blend : 55 % du Moka — le premium.",
      "En upgrade : +2 €/roll sur n'importe quel pré-roll.",
      "En vaporisation : 170–190 °C, profil très net.",
    ],
    variants: SACHET_VARIANTS_INDOOR,
    images: ["/360/bruce-banner/f00.webp", "/360/bruce-banner/f06.webp", "/360/bruce-banner/f12.webp"],
    badges: ["Indoor Bio", "Upgrade +2€"],
    featured: true,
    stock: "stock-faible",
    rating: 4.9,
    reviewCount: 76,
  },
];

/* ─────────────────────────── HELPERS ─────────────────────────── */

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.category === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(product: Product, count = 4): Product[] {
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  );
  const others = products.filter(
    (p) => p.category !== product.category && p.slug !== product.slug
  );
  return [...sameCategory, ...others].slice(0, count);
}

/** Fleurs complémentaires : autres familles, pour composer un blend */
export function getComplementaryProducts(product: Product, count = 4): Product[] {
  return products
    .filter((p) => p.category !== product.category && p.slug !== product.slug)
    .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    .slice(0, count);
}

export function minPricePerGram(p: Product): number {
  return Math.min(...p.variants.map((v) => v.price / v.grams));
}

export function startingPrice(p: Product): number {
  return Math.min(...p.variants.map((v) => v.price));
}

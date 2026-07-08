import type { Article, Box, FaqItem, Review, SignatureBlend } from "./types";

/* ─────────────────────────── LES BOXES ───────────────────────────
 * La gamme Boxes du dossier — tout inclus, le cadeau parfait.
 */
export const boxes: Box[] = [
  {
    slug: "box-decouverte",
    name: "Box Découverte",
    price: 15,
    tagline: "3 saveurs à tester",
    description:
      "Trois familles, trois échantillons : un citrus, un tropical, un boisé. La façon la plus simple de trouver ton registre avant de composer ton premier blend.",
    contents: [
      "3 mini-sachets de 1 g — trois familles de goût",
      "Le guide des blends de la maison",
      "Une feuille de dégustation à remplir (oui, comme pour le vin)",
    ],
    image: "/products/packaging-box.webp",
  },
  {
    slug: "box-soiree",
    name: "Box Soirée",
    price: 27,
    tagline: "duo + sachet + matos",
    description:
      "Le kit complet d'une bonne soirée : un pré-roll Duo roulé main, un sachet L'Essai du blend de ton choix, et le petit matériel qui va avec. Notre box la plus offerte.",
    contents: [
      "1 pré-roll Le Simple en Duo (2 fleurs au choix)",
      "1 sachet L'Essai · 2 g — blend au choix",
      "Feuilles, tips & grinder card BLENDIT",
    ],
    image: "/products/packaging-box.webp",
    best: true,
  },
  {
    slug: "box-rolling",
    name: "Box Rolling",
    price: 22,
    tagline: "kit DIY 5 g trim",
    description:
      "Pour ceux qui préfèrent rouler eux-mêmes : 5 g de trim premium Jungle Grower, et tout le nécessaire pour t'appliquer. Le meilleur rapport matière/prix de la gamme.",
    contents: [
      "5 g de trim premium (AB Bio, Rhône-Alpes)",
      "Feuilles slim + tips en carton recyclé",
      "Plateau à rouler format poche BLENDIT",
    ],
    image: "/products/packaging-box.webp",
  },
  {
    slug: "box-complete",
    name: "Box Complète",
    price: 55,
    tagline: "l'expérience totale",
    description:
      "Tout BLENDIT dans une boîte : un blend signature en sachet, deux pré-rolls, la box de dégustation et le matos. Pour offrir la maison entière — ou te la garder.",
    contents: [
      "1 sachet Ta Recette · 5 g — blend signature au choix",
      "2 pré-rolls Le Simple (Solo + Duo)",
      "3 mini-sachets découverte + guide des blends",
      "Matos complet : feuilles, tips, grinder card",
    ],
    image: "/products/packaging-box.webp",
  },
];

/* ─────────────────────────── LES 5 BLENDS SIGNATURE ───────────────────────────
 * Les « Big Mac » de BLENDIT — des noms qu'on commande sans expliquer.
 */
export const signatures: SignatureBlend[] = [
  {
    slug: "citrus",
    name: "Citrus",
    composition: [
      { productSlug: "lemon-haze-og", percent: 50 },
      { productSlug: "orange-bud", percent: 50 },
    ],
    flavor: "Citron · Orange mûre",
    flavorEmoji: "🍋",
    flavorColor: "#C9A227",
    stripe: [
      { color: "#7D9B76", width: 50 },
      { color: "#C9A227", width: 50 },
    ],
    fromPrice: 4,
    pitch: "Citron vif sur orange mûre. Celui qu'on commande en arrivant — et qu'on re-commande en partant.",
  },
  {
    slug: "exotique",
    name: "Exotique",
    composition: [
      { productSlug: "cherry-banana", percent: 40 },
      { productSlug: "hawaiian-haze", percent: 35 },
      { productSlug: "purple-haze", percent: 25 },
    ],
    flavor: "Tropical · Intense",
    flavorEmoji: "🍒",
    flavorColor: "#C47A4A",
    stripe: [
      { color: "#C47A4A", width: 40 },
      { color: "#C9A227", width: 35 },
      { color: "#8B6CB5", width: 25 },
    ],
    fromPrice: 7,
    pitch: "Cerise noire, ananas, banane mûre. Trois fleurs tropicales, zéro retenue. L'été en bague noire.",
  },
  {
    slug: "fume",
    name: "Fumé",
    composition: [
      { productSlug: "og-kush", percent: 45 },
      { productSlug: "gorilla-glue", percent: 35 },
      { productSlug: "orange-bud", percent: 20 },
    ],
    flavor: "Boisé · Terreux",
    flavorEmoji: "🌲",
    flavorColor: "#4A6F9E",
    stripe: [
      { color: "#C4622D", width: 45 },
      { color: "#5A8A5A", width: 35 },
      { color: "#4A6F9E", width: 20 },
    ],
    fromPrice: 7,
    pitch: "OG et colle de gorille sur une pointe d'orange. Boisé profond, presque tourbé — le caractère des fins de journée.",
  },
  {
    slug: "moka",
    name: "Moka",
    composition: [
      { productSlug: "bruce-banner", percent: 55 },
      { productSlug: "girl-scout-cookies", percent: 45 },
    ],
    flavor: "Café · Cacao",
    flavorEmoji: "☕",
    flavorColor: "#C8F045",
    stripe: [
      { color: "#C8F045", width: 55 },
      { color: "#2C4A7C", width: 45 },
    ],
    fromPrice: 12,
    pitch: "Indoor bio + icône californienne : café, cacao, fruits rouges. Le haut de la carte, tout simplement.",
  },
  {
    slug: "zeste",
    name: "Zeste",
    composition: [
      { productSlug: "lemon-haze-og", percent: 37 },
      { productSlug: "og-kush", percent: 35 },
      { productSlug: "gorilla-glue", percent: 28 },
    ],
    flavor: "Citrus · Boisé",
    flavorEmoji: "⚖️",
    flavorColor: "#7D9B76",
    stripe: [
      { color: "#7D9B76", width: 37 },
      { color: "#C4622D", width: 35 },
      { color: "#5A8A5A", width: 28 },
    ],
    fromPrice: 4,
    pitch: "L'équilibre citron / sous-bois. Le trait d'esprit de la carte — court, net, précis.",
  },
];

export function getSignature(slug: string): SignatureBlend | undefined {
  return signatures.find((s) => s.slug === slug);
}

/* ─────────────────────────── AVIS CLIENTS ─────────────────────────── */
export const reviews: Review[] = [
  {
    ref: "lemon-haze-og",
    author: "Marion T.",
    city: "Paris",
    rating: 5,
    date: "2026-06-18",
    title: "Le citron, le vrai",
    text: "Rien à voir avec ce que je prenais avant. Le profil citron est net du début à la fin. Ma base de blend systématique.",
  },
  {
    ref: "lemon-haze-og",
    author: "Karim B.",
    city: "Lyon",
    rating: 5,
    date: "2026-06-02",
    title: "Pilier mérité",
    text: "J'ai testé pas mal de Lemon Haze, celle-là est au-dessus. Dense, collante, et le nez citronné tient dans le temps. Le certificat bio téléchargeable, c'est un vrai plus.",
  },
  {
    ref: "citrus",
    author: "Sophie D.",
    city: "Bordeaux",
    rating: 5,
    date: "2026-06-25",
    title: "« Un Citrus », et tout le monde comprend",
    text: "Le mélange citron-orange est évident dès l'ouverture. Je commande « un Citrus en Simple » comme je commanderais un café. C'est exactement ça l'idée, non ?",
  },
  {
    ref: "og-kush",
    author: "Théo M.",
    city: "Nantes",
    rating: 5,
    date: "2026-06-20",
    title: "La valeur sûre",
    text: "Le fuel et le citron boisé bien présents, têtes denses, manucure propre. Cultivée en Rhône-Alpes, ça se sent que c'est séché avec soin.",
  },
  {
    ref: "exotique",
    author: "Élise R.",
    city: "Toulouse",
    rating: 5,
    date: "2026-06-15",
    title: "L'Exotique porte bien son nom",
    text: "Cerise, ananas, banane — je pensais que c'était du marketing, c'est juste la vérité. Mon blend de l'été, en sachet Le Mois direct.",
  },
  {
    ref: "bruce-banner",
    author: "Julien P.",
    city: "Lille",
    rating: 5,
    date: "2026-05-30",
    title: "L'upgrade vaut ses 2 euros",
    text: "L'indoor bio se voit à l'œil nu : résine partout, structure parfaite. Les notes fruits rouges + diesel sont d'une netteté rare. Le premium assumé.",
  },
  {
    ref: "cherry-banana",
    author: "Nadia K.",
    city: "Marseille",
    rating: 5,
    date: "2026-06-22",
    title: "Jamais senti ça ailleurs",
    text: "Cerise noire + banane crémeuse, c'est déroutant au début et addictif ensuite. Le profil le plus original du catalogue, sans débat.",
  },
  {
    ref: "moka",
    author: "Lucas V.",
    city: "Strasbourg",
    rating: 5,
    date: "2026-06-10",
    title: "Le Moka, haut de la carte",
    text: "Bruce Banner + Cookies : café, cacao, fruits rouges — le blend le plus riche que j'aie goûté. J'en recommande à tout le monde, c'est dire.",
  },
  {
    ref: "girl-scout-cookies",
    author: "Emma S.",
    city: "Rennes",
    rating: 5,
    date: "2026-06-19",
    title: "Le dessert",
    text: "Pâte à cookie et épices douces, bluffant. En Duo avec la Cherry & Banana c'est ma recette perso — enregistrée sous mon prénom, comme promis.",
  },
  {
    ref: "purple-haze",
    author: "Chloé F.",
    city: "Montpellier",
    rating: 4,
    date: "2026-06-05",
    title: "Magnifique",
    text: "Les têtes compactes sont superbes et le fruité est intense. Enlevé une étoile parce que mon sachet L'Essai est parti trop vite. C'est de ma faute, mais quand même.",
  },
  {
    ref: "box-soiree",
    author: "Hugo L.",
    city: "Nice",
    rating: 5,
    date: "2026-05-28",
    title: "Le cadeau parfait, confirmé",
    text: "Offerte à un pote difficile : duo roulé main, sachet, matos. Il a recommandé dans la foulée avec sa propre recette. Mission accomplie.",
  },
  {
    ref: "zeste",
    author: "Antoine G.",
    city: "Grenoble",
    rating: 5,
    date: "2026-06-08",
    title: "Zeste : court, net, précis",
    text: "Citron devant, sous-bois derrière, équilibre impeccable. J'ai essayé de composer mieux moi-même avec le configurateur. J'ai échoué.",
  },
];

/* ─────────────────────────── BLOG ─────────────────────────── */
export const articles: Article[] = [
  {
    slug: "guide-terpenes-gouts",
    title: "Terpènes : le guide pour composer un blend au goût, pas au hasard",
    excerpt:
      "Limonène, myrcène, caryophyllène — derrière ces noms de chimiste se cachent des profils que ton nez connaît déjà. Petit lexique pour composer au goût.",
    date: "2026-06-20",
    readingTime: "6 min",
    category: "Le goût",
    image: "/360/lemon-haze-og/f00.webp",
    body: [
      {
        paragraphs: [
          "Chez BLENDIT, on ne te parle jamais d'effets — on te parle de goût. Et le goût d'une fleur de CBD, ce sont ses terpènes : les molécules aromatiques que la plante produit, les mêmes qu'on retrouve dans le zeste de citron, le poivre noir ou la mangue.",
          "Apprendre à les reconnaître, c'est passer de « je prends quoi ? » à « aujourd'hui, 50 % citrus, 30 % boisé, 20 % tropical ». Voici les cinq qui reviennent le plus souvent dans nos neuf bacs.",
        ],
      },
      {
        heading: "Limonène — l'agrume",
        paragraphs: [
          "Le terpène du zeste de citron et de l'orange. C'est lui qui domine notre Lemon Haze OG et notre Orange Bud — réunies, elles forment le Citrus, notre blend signature. Un profil vif, frais, immédiatement reconnaissable.",
        ],
      },
      {
        heading: "Myrcène — le velours",
        paragraphs: [
          "Terreux, musqué, légèrement fruité (on le trouve aussi dans la mangue). C'est la rondeur de fond de l'OG Kush et du Bruce Banner. Les fleurs riches en myrcène font d'excellentes bases de blend.",
        ],
      },
      {
        heading: "Caryophyllène — le poivré",
        paragraphs: [
          "Le même que dans le poivre noir. Il signe l'OG Kush, la Gorilla Glue et l'épice cachée des Girl Scout Cookies. Un caractère qui structure un mélange — c'est lui qui tient le Fumé.",
        ],
      },
      {
        heading: "Ocimène et linalol — le tropical et le crémeux",
        paragraphs: [
          "L'ocimène apporte l'exubérance fruitée (Hawaiian Haze, Cherry & Banana), le linalol une rondeur florale presque crémeuse. Ensemble, ils font l'Exotique — l'été en bague noire.",
          "La meilleure façon d'apprendre reste de sentir. Au comptoir, on ouvre les bacs. En ligne, commence par la Box Découverte : trois familles contrastées, et ton nez fera le tri.",
        ],
      },
    ],
  },
  {
    slug: "glasshouse-greenhouse-indoor",
    title: "GlassHouse, GreenHouse, Indoor : ce que la culture change vraiment",
    excerpt:
      "Nos neuf bacs viennent des mêmes 9 hectares en Rhône-Alpes, mais de trois modes de culture différents. Voici ce que ça change dans ton blend.",
    date: "2026-05-30",
    readingTime: "6 min",
    category: "La culture",
    image: "/360/blueberry-dream/f00.webp",
    body: [
      {
        paragraphs: [
          "Toutes nos fleurs sortent de la même ferme : Jungle Grower, 9 hectares certifiés AB Bio en Rhône-Alpes. Mais entre une OG Kush de tunnel et un Bruce Banner d'indoor, la différence se sent dès l'ouverture du bac. Explication.",
        ],
      },
      {
        heading: "GreenHouse — les tunnels",
        paragraphs: [
          "La plante pousse sous tunnel, dans un écosystème maîtrisé et un sol vivant amendé en bio. C'est la culture de nos classiques robustes — OG Kush, Gorilla Glue, Orange Bud. Des fleurs de caractère, séchées lentement tête en bas pour préserver les terpènes.",
        ],
      },
      {
        heading: "GlassHouse — la serre de verre",
        paragraphs: [
          "Le soleil traverse, la pluie non. Certaines parcelles ajoutent une assistance lumineuse (notre Purple Haze « sous lampes »). Résultat : des têtes plus compactes, des profils plus nets. C'est la culture de la Lemon Haze OG, de l'Hawaiian Haze, de la Cherry & Banana et des Girl Scout Cookies — le cœur des bacs.",
        ],
      },
      {
        heading: "Indoor — le contrôle total",
        paragraphs: [
          "Lumière, hygrométrie, température : tout est piloté. Les fleurs sont plus denses, plus résineuses, plus chères à produire. Chez nous, l'indoor c'est le Bruce Banner — l'upgrade de la gamme, à +2 € par roll ou par gramme. Tu le sens à l'aveugle.",
          "Notre conseil : compose ta base avec les GreenHouse et GlassHouse, et garde l'upgrade indoor pour les jours qui le méritent. Et si tu hésites encore — viens sentir au comptoir.",
        ],
      },
    ],
  },
  {
    slug: "cbg-cest-quoi",
    title: "Le CBG, c'est quoi au juste ? (Et pourquoi il y a un bac du mois)",
    excerpt:
      "On l'appelle « la molécule mère ». Rare, plus chère à produire, avec des fleurs aux trichomes presque blancs. Explication sans jargon — promis.",
    date: "2026-06-12",
    readingTime: "5 min",
    category: "Les molécules",
    image: "/360/cannatonic/f00.webp",
    body: [
      {
        paragraphs: [
          "Le CBG (cannabigérol) est un cannabinoïde comme le CBD — même famille de molécules, même cadre légal en France (THC ≤ 0,3 %). Sa particularité : la plante en produit très peu naturellement. C'est le précurseur des autres cannabinoïdes, celui à partir duquel la plante fabrique le reste. D'où son surnom de « molécule mère ».",
        ],
      },
      {
        heading: "Pourquoi c'est rare",
        paragraphs: [
          "Pour obtenir des fleurs riches en CBG, il faut des variétés sélectionnées spécifiquement, récoltées tôt, avec des rendements plus faibles. Résultat : peu de producteurs s'y risquent, et les fleurs aux trichomes givrés, presque blancs, restent exceptionnelles.",
          "Chez BLENDIT, le CBG et le CBN vivent dans le bac du mois : environ 15 % de notre approvisionnement, sélectionné chez des fournisseurs spécialisés, en rotation régulière. Plus 5 % de variétés exclusives importées des USA. Quand c'est fini, c'est fini — jusqu'au prochain arrivage.",
        ],
      },
      {
        heading: "Et le goût ?",
        paragraphs: [
          "Un profil plus subtil que le CBD : poivre blanc, agrumes pâles, une minéralité presque crayeuse. Si tu passes au comptoir, demande à sentir le bac du mois — c'est le conversation-starter de la maison. Et abonne-toi à la lettre du comptoir : les arrivages y sont annoncés avant tout le monde.",
        ],
      },
    ],
  },
  {
    slug: "cbd-legal-france-2026",
    title: "CBD légal en France : où on en est en 2026",
    excerpt:
      "THC ≤ 0,3 %, vente aux majeurs, produits analysés. Le cadre est clair depuis un moment déjà — on fait le point, sans langue de bois.",
    date: "2026-05-15",
    readingTime: "4 min",
    category: "Le légal",
    image: "/360/og-kush/f00.webp",
    body: [
      {
        paragraphs: [
          "Oui, le CBD est légal en France. Comme la question revient souvent, mettons les choses au clair.",
        ],
      },
      {
        heading: "Le cadre",
        paragraphs: [
          "En France, les produits à base de chanvre sont légaux dès lors que leur teneur en THC ne dépasse pas 0,3 %. Toutes nos fleurs respectent ce seuil, et chaque variété Jungle Grower est accompagnée de son certificat d'analyse, téléchargeable sur la fiche du producteur et disponible sur demande.",
          "La vente est réservée aux personnes majeures. C'est pour ça qu'on te demande ton âge à l'entrée du site, et une pièce d'identité en boutique si le doute existe.",
        ],
      },
      {
        heading: "Ce qu'on ne te dira jamais",
        paragraphs: [
          "Le CBD n'est pas un médicament, et on ne te promettra jamais qu'il soigne quoi que ce soit. Chez BLENDIT, on met en avant le goût : des profils aromatiques, des textures, des origines.",
          "Transparence totale : producteur unique nommé (Jungle Grower, AB Bio, Rhône-Alpes), cultures détaillées sur chaque fiche, analyses disponibles. Rien à cacher — c'est même écrit dans notre charte.",
        ],
      },
    ],
  },
];

/* ─────────────────────────── FAQ ─────────────────────────── */
export const faqItems: FaqItem[] = [
  {
    category: "produits",
    question: "Vos produits sont-ils légaux ?",
    answer:
      "Oui. Toutes nos fleurs affichent un taux de THC inférieur ou égal à 0,3 %, conformément à la réglementation française. Chaque variété est accompagnée du certificat d'analyse du producteur, disponible sur demande.",
  },
  {
    category: "produits",
    question: "D'où viennent vos fleurs ?",
    answer:
      "D'un seul producteur, qu'on nomme fièrement : Jungle Grower, cultivateur certifié AB Bio en Rhône-Alpes — 9 hectares de GreenHouse, GlassHouse et Indoor. Neuf variétés dont cinq génétiques américaines cultivées en France.",
  },
  {
    category: "produits",
    question: "Un blend, c'est quoi exactement ?",
    answer:
      "Notre spécialité. Tu choisis tes fleurs parmi les 9 variétés, tu fixes tes proportions et ton format : pré-roll prêt à fumer ou sachet au gramme. On prépare ton mélange à la main et on te l'envoie. Et si tu préfères qu'on choisisse pour toi, nos 5 blends signature (Citrus, Exotique, Fumé, Moka, Zeste) sont prêts à commander.",
  },
  {
    category: "produits",
    question: "C'est quoi l'« upgrade indoor » ?",
    answer:
      "Le Bruce Banner est notre seule fleur cultivée en indoor bio — plus dense, plus résineuse, plus chère à produire. L'intégrer dans un pré-roll ou un blend coûte +2 € par roll ou par gramme. C'est le seul supplément de toute la gamme, et il se justifie au premier regard.",
  },
  {
    category: "produits",
    question: "Et le CBG, le CBN, les nouveautés ?",
    answer:
      "On les propose en édition du mois : environ 15 % de notre sélection (CBG, CBN via des fournisseurs spécialisés) et 5 % de variétés exclusives importées des USA, en rotation régulière. Annoncées dans la newsletter avant tout le monde. Quand c'est fini, c'est fini.",
  },
  {
    category: "produits",
    question: "Comment je consomme vos fleurs ?",
    answer:
      "En infusion (3 à 4 minutes dans un corps gras — lait entier, huile de coco) ou en vaporisation (155 à 195 °C selon le profil, les températures conseillées figurent sur chaque fiche). La combustion n'est pas recommandée. Chaque fiche produit détaille les usages adaptés à la fleur.",
  },
  {
    category: "commande",
    question: "Je dois avoir quel âge pour commander ?",
    answer:
      "18 ans, sans exception. La vérification est demandée à l'entrée du site et un justificatif peut être exigé à la livraison comme en boutique.",
  },
  {
    category: "commande",
    question: "Quels moyens de paiement acceptez-vous ?",
    answer:
      "Carte bancaire (Visa, Mastercard, CB), Apple Pay et Google Pay. Le paiement est sécurisé et tes données bancaires ne transitent jamais par nos serveurs.",
  },
  {
    category: "commande",
    question: "Je peux modifier ou annuler ma commande ?",
    answer:
      "Tant qu'elle n'est pas expédiée, oui : écris-nous via la page contact avec ton numéro de commande, on s'en occupe. Une fois le colis parti, il faudra passer par un retour classique.",
  },
  {
    category: "livraison",
    question: "Livraison : délais et tarifs ?",
    answer:
      "Expédition sous 24 h ouvrées, livraison en 48–72 h en France métropolitaine. 4,90 € en point relais, 6,90 € à domicile, offerte dès 60 € d'achat. Colis neutre, sans mention du contenu — discrétion totale.",
  },
  {
    category: "livraison",
    question: "Vous livrez où ?",
    answer:
      "France métropolitaine, Belgique et Luxembourg pour le moment. La Suisse arrive — la législation y est différente et on préfère faire les choses proprement.",
  },
  {
    category: "livraison",
    question: "Il y a une boutique physique ?",
    answer:
      "Pas encore : BLENDIT est 100 % en ligne pour le moment. Tu composes ton blend sur le site, on le prépare à la main à la commande et on te l'expédie partout en France. Une boutique physique fait partie des projets — abonne-toi à la lettre pour être prévenu·e en premier.",
  },
  {
    category: "legal",
    question: "Le CBD peut-il me faire échouer à un test salivaire ?",
    answer:
      "Nos produits respectent le seuil légal de THC (≤ 0,3 %), mais des traces peuvent subsister et certains tests y sont sensibles. Si tu es soumis à des dépistages (professionnels ou routiers), tiens-en compte — on préfère te le dire clairement que te vendre du rêve.",
  },
  {
    category: "legal",
    question: "Puis-je voyager avec vos produits ?",
    answer:
      "En France métropolitaine, oui, en conservant l'emballage d'origine et la preuve d'achat (les analyses sont disponibles sur demande). À l'étranger, la législation varie fortement : renseigne-toi avant de passer une frontière — oui, même pour Genève.",
  },
  {
    category: "legal",
    question: "Vos produits sont-ils des médicaments ?",
    answer:
      "Non, et on ne te dira jamais le contraire. Nos fleurs sont des produits de bien-être vendus pour leurs profils aromatiques. Elles ne soignent, ne guérissent et ne préviennent aucune maladie. Femmes enceintes ou allaitantes : abstenez-vous. En cas de traitement médical, parles-en à ton médecin.",
  },
];

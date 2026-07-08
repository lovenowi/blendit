import { INDOOR_UPGRADE, products, PREROLLS as PREROLL_FORMATS } from "./products";
import { sachetPrice, formatName } from "./pricing";
import { boxes, signatures } from "./content";

/**
 * Recalcul AUTORITAIRE des prix, côté serveur uniquement.
 *
 * Règle d'or e-commerce : ne jamais faire confiance au montant envoyé par le
 * navigateur. On reconstruit le prix de chaque ligne à partir de sa clé et du
 * catalogue, exactement comme le fait le client — mais ici c'est la source de
 * vérité. Toute clé inconnue ou incohérente est rejetée (retourne null).
 */

/** Prix unitaire (€) recalculé pour une clé de panier, ou null si invalide. */
export function lineUnitPrice(key: string): number | null {
  // 1) Box — box-<slug>
  if (key.startsWith("box-")) {
    const slug = key.slice("box-".length);
    const box = boxes.find((b) => b.slug === slug);
    return box ? box.price : null;
  }

  // 2) Blend signature — signature-<blendSlug>-<formatSlug>
  if (key.startsWith("signature-")) {
    for (const blend of signatures) {
      for (let i = 0; i < PREROLL_FORMATS.length; i++) {
        if (key === `signature-${blend.slug}-${PREROLL_FORMATS[i].slug}`) {
          return blend.fromPrice + i * 3;
        }
      }
    }
    return null;
  }

  // 3) Pré-roll composé — preroll|<formatSlug>|slug:pct+slug:pct
  if (key.startsWith("preroll|")) {
    const [, formatSlug, compo] = key.split("|");
    const format = PREROLL_FORMATS.find((f) => f.slug === formatSlug);
    if (!format || !compo) return null;
    const parts = parseCompo(compo);
    if (!parts) return null;
    const flowers = parts.map((p) => products.find((pr) => pr.slug === p.slug));
    if (flowers.some((f) => !f)) return null;
    if (parts.length < 1 || parts.length > 2) return null;
    const base = parts.length === 1 ? format.solo : format.duo;
    const hasIndoor = flowers.some((f) => f!.indoor);
    return base + (hasIndoor ? INDOOR_UPGRADE : 0);
  }

  // 4) Sachet au gramme — sachet|<grams>g|slug:pct+slug:pct
  if (key.startsWith("sachet|")) {
    const [, gramsPart, compo] = key.split("|");
    const grams = Number(String(gramsPart).replace(/g$/, ""));
    if (!Number.isFinite(grams) || grams < 2 || grams > 20 || !compo) return null;
    const parts = parseCompo(compo);
    if (!parts) return null;
    const flowers = parts.map((p) => ({
      ...p,
      product: products.find((pr) => pr.slug === p.slug),
    }));
    if (flowers.some((f) => !f.product)) return null;
    const totalPct = parts.reduce((s, p) => s + p.percent, 0);
    if (totalPct !== 100) return null;
    const indoorShare = flowers.find((f) => f.product!.indoor)?.percent ?? 0;
    return sachetPrice(grams, indoorShare);
  }

  // 5) Variante produit simple — <productSlug>-<grams>
  for (const p of products) {
    for (const v of p.variants) {
      if (key === `${p.slug}-${v.grams}`) return v.price;
    }
  }

  return null;
}

function parseCompo(compo: string): { slug: string; percent: number }[] | null {
  const parts = compo.split("+").map((seg) => {
    const idx = seg.lastIndexOf(":");
    if (idx < 0) return null;
    const slug = seg.slice(0, idx);
    const percent = Number(seg.slice(idx + 1));
    if (!slug || !Number.isFinite(percent) || percent < 0 || percent > 100) return null;
    return { slug, percent };
  });
  if (parts.some((p) => p === null)) return null;
  return parts as { slug: string; percent: number }[];
}

export interface ValidatedLine {
  key: string;
  quantity: number;
  unitPrice: number;
  label: string;
}

export interface ValidatedCart {
  ok: boolean;
  lines: ValidatedLine[];
  subtotal: number;
}

/** Valide et recalcule tout le panier. Rejette si une ligne est invalide. */
export function validateCart(
  items: { key: string; quantity: number }[]
): ValidatedCart {
  const lines: ValidatedLine[] = [];
  let subtotal = 0;
  for (const item of items) {
    const qty = Math.floor(Number(item.quantity));
    if (!Number.isFinite(qty) || qty < 1 || qty > 99) return { ok: false, lines: [], subtotal: 0 };
    const unit = lineUnitPrice(String(item.key));
    if (unit == null) return { ok: false, lines: [], subtotal: 0 };
    subtotal += unit * qty;
    lines.push({ key: item.key, quantity: qty, unitPrice: unit, label: labelFor(item.key) });
  }
  return { ok: true, lines, subtotal: Math.round(subtotal * 100) / 100 };
}

/** Libellé lisible pour Stripe (name du line item). */
function labelFor(key: string): string {
  if (key.startsWith("box-")) {
    const b = boxes.find((x) => `box-${x.slug}` === key);
    return b ? b.name : "Box BLENDIT";
  }
  if (key.startsWith("signature-")) {
    for (const blend of signatures) {
      for (const f of PREROLL_FORMATS) {
        if (key === `signature-${blend.slug}-${f.slug}`) return `${blend.name} — ${f.name}`;
      }
    }
    return "Blend signature";
  }
  if (key.startsWith("preroll|")) {
    const [, formatSlug, compo] = key.split("|");
    const f = PREROLL_FORMATS.find((x) => x.slug === formatSlug);
    const n = (compo?.split("+").length ?? 1) >= 2 ? "Duo" : "Solo";
    return `Pré-roll ${n} · ${f?.name ?? ""}`.trim();
  }
  if (key.startsWith("sachet|")) {
    const [, gramsPart] = key.split("|");
    const grams = Number(String(gramsPart).replace(/g$/, ""));
    const preset = formatName(grams);
    return preset ? `${preset} — blend perso` : `Sachet ${grams} g — blend perso`;
  }
  for (const p of products) {
    for (const v of p.variants) {
      if (key === `${p.slug}-${v.grams}`) return `${p.name} — ${v.name}`;
    }
  }
  return "Article BLENDIT";
}

/* Codes promo — source de vérité serveur (identique au front). */
const PROMO: Record<string, number> = { BIENVENUE10: 0.1 };

export function promoRate(code?: string | null): number {
  if (!code) return 0;
  return PROMO[code.trim().toUpperCase()] ?? 0;
}

export const FREE_SHIPPING = 60;
export const SHIP_RELAY = 4.9;
export const SHIP_HOME = 6.9;

export function shippingCost(subtotalAfterPromo: number, delivery: "relais" | "domicile"): number {
  if (subtotalAfterPromo >= FREE_SHIPPING) return 0;
  return delivery === "domicile" ? SHIP_HOME : SHIP_RELAY;
}

import { INDOOR_UPGRADE } from "./products";

/**
 * Vente au gramme — prix dégressif de la gamme sachets :
 * 2 g → 4,00 €/g · 5 g → 3,60 €/g · 10 g → 3,20 €/g · 20 g → 2,90 €/g
 * Entre les paliers : interpolation linéaire. Aux paliers exacts,
 * on retombe pile sur les prix de la nomenclature (8/18/32/58 €).
 */
const ANCHORS: [grams: number, perGram: number][] = [
  [2, 4.0],
  [5, 3.6],
  [10, 3.2],
  [20, 2.9],
];

export const MIN_GRAMS = 2;
export const MAX_GRAMS = 20;
export const BASE_PER_GRAM = ANCHORS[0][1];

export function perGramPrice(grams: number): number {
  const g = Math.min(Math.max(grams, MIN_GRAMS), MAX_GRAMS);
  for (let i = 0; i < ANCHORS.length - 1; i++) {
    const [g1, p1] = ANCHORS[i];
    const [g2, p2] = ANCHORS[i + 1];
    if (g <= g2) {
      const t = (g - g1) / (g2 - g1);
      return p1 + (p2 - p1) * t;
    }
  }
  return ANCHORS[ANCHORS.length - 1][1];
}

/** Prix d'un sachet au gramme, upgrade indoor au prorata inclus, arrondi aux 10 centimes. */
export function sachetPrice(grams: number, indoorSharePct: number): number {
  const base = grams * perGramPrice(grams);
  const upgrade = grams * (indoorSharePct / 100) * INDOOR_UPGRADE;
  return Math.round((base + upgrade) * 10) / 10;
}

/** Remise (%) par gramme vs le prix d'entrée (2 g). */
export function discountPct(grams: number): number {
  return Math.round((1 - perGramPrice(grams) / BASE_PER_GRAM) * 100);
}

/** Nom de la nomenclature si le grammage tombe sur un format connu. */
export function formatName(grams: number): string | null {
  switch (grams) {
    case 2:
      return "L'Essai";
    case 5:
      return "Ta Recette";
    case 10:
      return "Le Mois";
    case 20:
      return "Le Stock";
    default:
      return null;
  }
}

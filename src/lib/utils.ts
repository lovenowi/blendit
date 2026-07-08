export function formatPrice(value: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Sérialise un objet JSON-LD pour injection sûre dans <script>.
 * Échappe les caractères qui pourraient fermer la balise ou amorcer du HTML.
 */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

export const SITE_URL = "https://blendit.fr";
export const SITE_NAME = "BLENDIT";
export const FREE_SHIPPING_THRESHOLD = 60;
export const SHIPPING_RELAY = 4.9;
export const SHIPPING_HOME = 6.9;

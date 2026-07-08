/**
 * Limiteur de débit en mémoire (fenêtre glissante par clé).
 *
 * Suffisant pour un déploiement mono-instance : protège le login admin du
 * brute-force et les routes publiques du flood. En multi-instance (serverless),
 * remplacer le Map par un store partagé (Redis, Upstash) — l'API reste identique.
 */

interface Bucket {
  hits: number[]; // timestamps (ms) des requêtes dans la fenêtre
}

const store = new Map<string, Bucket>();

// Purge périodique pour éviter la croissance mémoire (clés inactives).
let lastSweep = 0;
function sweep(now: number, windowMs: number) {
  if (now - lastSweep < 60_000) return;
  lastSweep = now;
  for (const [key, b] of store) {
    if (b.hits.length === 0 || now - b.hits[b.hits.length - 1] > windowMs) {
      store.delete(key);
    }
  }
}

export interface RateResult {
  ok: boolean;
  remaining: number;
  retryAfterSec: number;
}

/**
 * Enregistre une tentative pour `key` et indique si elle est autorisée.
 * @param limit    nombre max de requêtes dans la fenêtre
 * @param windowMs taille de la fenêtre en ms
 */
export function rateLimit(key: string, limit: number, windowMs: number): RateResult {
  const now = Date.now();
  sweep(now, windowMs);

  const bucket = store.get(key) ?? { hits: [] };
  // Ne garder que les hits encore dans la fenêtre.
  bucket.hits = bucket.hits.filter((t) => now - t < windowMs);

  if (bucket.hits.length >= limit) {
    const oldest = bucket.hits[0];
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    store.set(key, bucket);
    return { ok: false, remaining: 0, retryAfterSec };
  }

  bucket.hits.push(now);
  store.set(key, bucket);
  return { ok: true, remaining: limit - bucket.hits.length, retryAfterSec: 0 };
}

/**
 * Helpers HTTP serveur : lecture de body bornée (anti-DoS), IP client,
 * vérification d'origine (anti-CSRF pour les requêtes qui changent l'état).
 */

/** IP best-effort derrière un proxy (X-Forwarded-For / X-Real-IP). */
export function clientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

/**
 * Lit le corps en bornant la taille réellement lue (le stream est coupé
 * dès dépassement — un Content-Length menteur ne suffit pas à contourner).
 * Retourne null si la limite est franchie.
 */
export async function readBodyLimited(req: Request, maxBytes: number): Promise<string | null> {
  const cl = req.headers.get("content-length");
  if (cl && Number(cl) > maxBytes) return null;

  const reader = req.body?.getReader();
  if (!reader) return await req.text();

  let received = 0;
  const chunks: Uint8Array[] = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    received += value.length;
    if (received > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString("utf8");
}

export type JsonResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; error: string };

/** Lit + parse un JSON borné. Erreurs typées prêtes à renvoyer. */
export async function readJson<T>(req: Request, maxBytes = 16_384): Promise<JsonResult<T>> {
  const raw = await readBodyLimited(req, maxBytes);
  if (raw === null) return { ok: false, status: 413, error: "Requête trop volumineuse." };
  try {
    return { ok: true, data: JSON.parse(raw) as T };
  } catch {
    return { ok: false, status: 400, error: "Requête invalide." };
  }
}

/**
 * Vérifie que la requête vient bien du même site (défense CSRF en profondeur,
 * en plus du cookie SameSite=Lax). On compare l'hôte de l'en-tête Origin à
 * celui de Host. Si Origin est absent (certains clients légitimes), on laisse
 * passer — le cookie SameSite reste la protection principale.
 */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const host = req.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

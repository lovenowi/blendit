import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Auth admin minimaliste mais réelle : mot de passe côté serveur + cookie
 * httpOnly signé (HMAC). Aucune dépendance externe.
 * En prod, définir ADMIN_PASSWORD et ADMIN_SESSION_SECRET dans l'environnement.
 */

export const ADMIN_COOKIE = "blendit_admin";
const TTL_MS = 12 * 60 * 60 * 1000; // 12 h

function password(): string {
  return process.env.ADMIN_PASSWORD || "blendit-admin-2026";
}
function secret(): string {
  return process.env.ADMIN_SESSION_SECRET || "dev-insecure-secret-change-me";
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

export function checkPassword(input: string): boolean {
  return safeEqual(String(input ?? ""), password());
}

/** Jeton = "<expiry>.<hmac(expiry)>" */
export function createToken(): string {
  const exp = String(Date.now() + TTL_MS);
  return `${exp}.${sign(exp)}`;
}

export function verifyToken(token: string | undefined): boolean {
  if (!token) return false;
  const dot = token.indexOf(".");
  if (dot < 0) return false;
  const exp = token.slice(0, dot);
  const mac = token.slice(dot + 1);
  if (!safeEqual(mac, sign(exp))) return false;
  return Number(exp) > Date.now();
}

/** À appeler dans un Server Component / Route Handler. */
export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return verifyToken(store.get(ADMIN_COOKIE)?.value);
}

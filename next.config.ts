import type { NextConfig } from "next";
import path from "node:path";

/**
 * En-têtes de sécurité appliqués à toutes les routes.
 * CSP : l'app ne charge aucun script/police/style tiers (next/font auto-héberge
 * les polices, les images sont locales). Stripe Checkout fonctionne par
 * redirection top-level, donc pas besoin d'ouvrir frame-src/connect-src vers lui.
 * 'unsafe-inline' reste nécessaire pour le bootstrap de Next et les styles inline
 * de framer-motion/Tailwind — en production sous nonce, on pourra le durcir.
 */
// React en mode dev a besoin de 'unsafe-eval' (jamais en production).
const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
];

// Données sensibles : jamais mises en cache (navigateur, proxy, CDN).
const noStore = { key: "Cache-Control", value: "no-store, must-revalidate" };

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Sortie autonome UNIQUEMENT hors Vercel (Docker/Railway/VPS) : Next copie le
  // strict nécessaire dans .next/standalone. Sur Vercel, cette option casse le
  // routage (404) car Vercel gère sa propre sortie → on la désactive quand la
  // variable d'environnement VERCEL est présente.
  ...(process.env.VERCEL
    ? {}
    : { output: "standalone" as const, outputFileTracingRoot: path.resolve(process.cwd()) }),
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/admin/:path*", headers: [noStore, { key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/api/:path*", headers: [noStore] },
    ];
  },
};

export default nextConfig;

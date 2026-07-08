# syntax=docker/dockerfile:1

# ─────────────────────────────────────────────────────────────
# BLENDIT — image de production (Next.js 16, sortie standalone)
# Base Debian slim : compatibilité sharp (optimisation d'images) sans bidouille.
# ─────────────────────────────────────────────────────────────

# 1) Dépendances (avec dev deps, nécessaires au build)
FROM node:22-bookworm-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# 2) Build
FROM node:22-bookworm-slim AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# 3) Runner minimal
FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# Utilisateur non-root
RUN groupadd -g 1001 nodejs && useradd -u 1001 -g nodejs -m nextjs

# Sortie autonome : serveur + node_modules tracés, static et public.
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Base de commandes persistante (on repart d'un dossier vide ; à monter en volume).
RUN rm -rf /app/data && mkdir -p /app/data && chown -R nextjs:nodejs /app/data
VOLUME /app/data

USER nextjs
EXPOSE 3000

# Vérifie que le serveur répond.
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]

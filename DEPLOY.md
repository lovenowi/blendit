# Déployer BLENDIT en production

Le site est une app **Next.js 16 avec serveur Node** (routes API, base de commandes en
fichier JSON, webhook Stripe). Il lui faut donc un **hébergeur Node.js avec disque
persistant** et **une seule instance**. Ce n'est **pas** un export statique.

> ⚠️ **Vercel / serverless** : ne convient pas en l'état — le système de fichiers y est
> éphémère, `data/orders.json` serait effacé à chaque requête. Il faudrait d'abord
> remplacer `src/lib/orders.ts` par une vraie base (Postgres/KV). Pour un lancement,
> pars sur une des 3 options ci-dessous.

## Prérequis communs — les secrets

Génère deux secrets forts :

```bash
# ADMIN_SESSION_SECRET (signe le cookie admin)
openssl rand -hex 32
# ADMIN_PASSWORD (ton mot de passe du back-office /admin) — choisis-en un long
```

Variables d'environnement à définir :

| Variable | Requis | Rôle |
|---|---|---|
| `ADMIN_PASSWORD` | ✅ | Mot de passe du back-office `/admin` |
| `ADMIN_SESSION_SECRET` | ✅ | Clé de signature du cookie admin |
| `STRIPE_SECRET_KEY` | ⛅ | Paiements réels (absent = **mode démo**) |
| `STRIPE_WEBHOOK_SECRET` | ⛅ | Validation serveur des paiements |
| `NODE_ENV=production` | ✅ | Active `Secure` cookie + HSTS |

---

## Option A — Railway (le plus rapide)

1. Pousse `blendit/` sur un repo GitHub.
2. [railway.app](https://railway.app) → **New Project → Deploy from GitHub**.
3. Railway détecte le `Dockerfile` et build automatiquement.
4. Onglet **Variables** : ajoute les variables du tableau ci-dessus.
5. Onglet **Settings → Volumes** : monte un volume sur **`/app/data`** (sinon les
   commandes disparaissent au redéploiement).
6. **Generate Domain** → ton URL HTTPS est prête.

## Option B — Render (blueprint fourni)

Le fichier [`render.yaml`](render.yaml) est déjà prêt.

1. Pousse le repo sur GitHub.
2. [render.com](https://render.com) → **New → Blueprint** → sélectionne le repo.
3. Render lit `render.yaml` : crée le service Docker **et** le disque persistant
   `/app/data`, et génère `ADMIN_SESSION_SECRET` tout seul.
4. Renseigne `ADMIN_PASSWORD`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`.
5. Deploy → URL HTTPS fournie.

## Option C — VPS (OVH, Hetzner… ~5 €/mois)

Sur un serveur Ubuntu avec Docker + le plugin compose installés :

```bash
git clone <ton-repo> && cd blendit
cp .env.example .env      # puis édite .env avec tes secrets
docker compose up -d --build
```

Le site tourne sur le port 3000. Mets **HTTPS** devant avec Caddy (certificat
Let's Encrypt automatique) — le [`Caddyfile`](Caddyfile) est fourni :

```bash
# installe Caddy, remplace le domaine dans le Caddyfile, puis :
sudo caddy run --config ./Caddyfile
```

Fais pointer ton domaine (enregistrement A) vers l'IP du VPS avant de lancer Caddy.

---

## Activer les vrais paiements Stripe

1. Récupère `STRIPE_SECRET_KEY` (`sk_live_…`) dans le dashboard Stripe.
2. **Developers → Webhooks → Add endpoint** :
   - URL : `https://ton-domaine.fr/api/webhook/stripe`
   - Événement : `checkout.session.completed`
   - Copie le `whsec_…` → variable `STRIPE_WEBHOOK_SECRET`.
3. Redéploie. Sans ces clés, le site reste en **mode démo** (commande créée, aucune
   carte débitée) — pratique pour tester la mise en ligne d'abord.

## Vérifier après mise en ligne

- `https://ton-domaine.fr` s'affiche en HTTPS.
- `https://ton-domaine.fr/admin` → page de connexion (mot de passe = `ADMIN_PASSWORD`).
- Passe une commande test → elle apparaît dans le CRM.
- `https://ton-domaine.fr/robots.txt` n'expose ni `/admin` ni `/api`.

## Sauvegardes

La base est le fichier `data/orders.json` sur le volume. Sauvegarde-le
régulièrement (`docker compose cp web:/app/data/orders.json ./backup-$(date +%F).json`
sur VPS, ou snapshot du disque chez Railway/Render).

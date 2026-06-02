# 🎬 LiveGift — Système de lives & cadeaux virtuel (style TikTok)

## Stack technique
- **Next.js 14** (App Router) + TypeScript
- **Prisma** + PostgreSQL
- **NextAuth.js** (authentification)
- **Stripe** (achat de jetons) + **Stripe Connect** (retraits créateurs)
- **Agora.io** (live streaming vidéo/audio en temps réel)
- **Tailwind CSS**

## Fonctionnalités
- ✅ Inscription / connexion
- ✅ Achat de jetons (Stripe Checkout) — 100 jetons = 1€
- ✅ Lives vidéo en direct (Agora RTC)
- ✅ Envoi de cadeaux pendant un live (débit jetons expéditeur)
- ✅ Gains créateur en temps réel (crédit earnings)
- ✅ Retrait en euros via Stripe Connect (taux 50%)
- ✅ Historique des transactions
- ✅ Dashboard créateur

## Installation

### 1. Cloner et installer
```bash
npm install
```

### 2. Configurer les variables d'environnement
```bash
cp .env.example .env
```
Remplis chaque variable dans `.env` :

**Stripe :**
1. Va sur https://dashboard.stripe.com
2. Récupère `STRIPE_SECRET_KEY` et `STRIPE_PUBLISHABLE_KEY` dans Developers > API keys
3. Active Stripe Connect dans Settings > Connect
4. Récupère `STRIPE_CONNECT_CLIENT_ID` dans Connect > Settings
5. Configure le webhook (`/api/stripe/webhook`) et récupère `STRIPE_WEBHOOK_SECRET`

**Agora.io :**
1. Va sur https://console.agora.io
2. Crée un projet, récupère `AGORA_APP_ID` et `AGORA_APP_CERTIFICATE`

**Base de données :**
```
DATABASE_URL="postgresql://user:password@localhost:5432/livegift"
```

**NextAuth :**
```bash
openssl rand -base64 32  # → NEXTAUTH_SECRET
```

### 3. Initialiser la base de données
```bash
npm run db:push
npm run db:generate
```

### 4. Lancer en développement
```bash
npm run dev
```

### 5. Tester les webhooks Stripe en local
```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

## Taux de conversion
| Action | Taux |
|--------|------|
| Achat jetons | 100 jetons = 1€ |
| Retrait créateur | 50% (500 jetons reçus = 2.50€) |
| Minimum retrait | 1 000 jetons |

Tu peux modifier ces taux dans `.env` avec `TOKENS_PER_EURO` et `CREATOR_PAYOUT_RATE`.

## Architecture

```
app/
  page.tsx              → Page d'accueil (liste des lives)
  login/                → Connexion
  register/             → Inscription
  wallet/               → Portefeuille (achat jetons + retraits)
  live/
    create/             → Démarrer un live (Agora hôte)
    [id]/               → Regarder un live (Agora audience + cadeaux)
  dashboard/            → Profil créateur
  api/
    auth/               → NextAuth + register
    agora/token/        → Génération token Agora
    lives/              → CRUD lives
    gifts/              → Envoi de cadeaux
    wallet/             → Solde et historique
    stripe/
      checkout/         → Création session paiement
      webhook/          → Réception confirmations Stripe
      connect/          → Onboarding créateur
      withdraw/         → Demande de retrait

lib/
  prisma.ts             → Client Prisma
  auth.ts               → Config NextAuth
  stripe.ts             → Client Stripe + packs + conversion
  agora.ts              → Génération tokens Agora
  gifts.ts              → Catalogue cadeaux

prisma/
  schema.prisma         → Modèles BDD
```

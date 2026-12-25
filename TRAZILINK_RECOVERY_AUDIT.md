# Audit de reprise — TranziLink (`ANTIVIR6/TranziLink`)

> Date de vérification : 2026-12-24
> Rédigé en mode **lecture seule sur la base de données** (aucune migration, suppression ou réinitialisation effectuée pendant cet audit).

## 1. État réel vérifié du dépôt

| Élément | Valeur vérifiée |
|---|---|
| Dépôt GitHub | `https://github.com/ANTIVIR6/TranziLink.git` (`origin/main`) |
| Branche locale | `main` (suivi de `origin/main`) |
| Dernier commit vérifié avant cette reprise | `ff7959d` (`feat: add Wave 2 auth, quotes, messaging, pro dashboard, and admin KYC`) |
| Commits précédents | `a1bc98c` (Vague 1), `b496edb` (PRD + Stitch), `4f169e2` (socle `izikit`) |
| Environnement | Windows / PowerShell 5.1 (**toujours utiliser `pnpm.cmd`**) |
| Stack | Next.js 16.2.6 (App Router) · React 19 · Tailwind CSS v4 · Prisma 5.22 · Neon PostgreSQL · Vitest 3.2 |
| Fichiers protégés `CLAUDE.md` | **Intacts** (aucune modification) |

## 2. Base de données Neon (lecture seule)

6 migrations appliquées et confirmées dans `frontend/prisma/migrations/` :
- Starter `izikit` : `0_init`, `1_oauth_accounts`, `2_organizations`, `3_admin`, `4_phase3_admin_orders`
- TranziLink V1 : `5_tranzilink_domain`

Comptage réel des lignes (vérifié via Prisma en lecture seule) :

| Table | Lignes |
|---|---|
| `User` | 7 (dont **0 `SUPERADMIN`**) |
| `ForwarderProfile` | 6 (tous `APPROVED`) |
| `ForwarderRoute` | 12 |
| `Subscription` | 6 |
| `Review` | 6 |
| `Shipment` | 2 (`TZL-2026-0042`, `TZL-2026-0089`) |
| `ShipmentEvent` | 5 |
| `QuoteRequest` | 0 |
| `Conversation` | 0 |
| `Message` | 0 |
| `Favorite` | 0 |

## 3. Ce qui existe réellement (Vague 1 & Vague 2)

### Pages Next.js (`frontend/src/app/` — 13 pages)
- **TranziLink (11) :** `/` · `/transitaires` · `/transitaires/[slug]` · `/suivi` · `/connexion` · `/inscription` · `/onboarding` · `/devis/nouveau` · `/messages` · `/pro` · `/admin`
- **Starter conservées (2) :** `/auth/error` · `/settings`

### API Route Handlers (53 fichiers `route.ts`)
- **TranziLink (10) :** `forwarders`, `forwarders/[slug]`, `shipments/[code]`, `quotes`, `conversations`, `conversations/[id]/messages`, `pro/overview`, `pro/routes`, `pro/shipments`, `admin/forwarders` (toutes avec `export const runtime = 'nodejs'`).
- **Starter (43) :** auth, admin, cron, notifications, orders, withdrawals, upload, webhooks Bictorys, health, readyz.

### Skills présents dans `.claude/skills/`
- `stitch-design-implementation` (renommé et adapté depuis `banani-design-implementation`)
- `izisaas-payments-handler` (couvre Stripe, Moneroo, Bictorys, PayTech — **aucun adaptateur `moneriz.com` existant**)
- `setup-kit`
- `ui-ux-pro-max`

### Adaptateurs de paiement présents (`frontend/src/lib/server/payments/`)
- `bictorys.ts`, `provider.ts`, `provider-singleton.ts`, `circuit-breaker.ts`, `commission.ts`.
- **Absent :** aucun adaptateur **`moneriz.com`** (FCFA / XOF) ni passerelle **carte bancaire MRU**.

## 4. Variables d’environnement (`frontend/.env.local`, valeurs masquées)

- **Configurées :** `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, `ENCRYPTION_KEY`, `CRON_SECRET`, `APP_URL`, `COOKIE_PREFIX`.
- **Vides (inertes / fallback mémoire) :** `UPSTASH_REDIS_REST_URL`, `RESEND_API_KEY`, `CLOUDINARY_CLOUD_NAME`, `GOOGLE_CLIENT_ID`, `BICTORYS_API_KEY`, `SENTRY_DSN`.

## 5. Classement des problèmes connus par priorité

### Priorité P0 — Sécurité & fiabilité immédiate
1. **Mot de passe Neon à renouveler** (l’URL a été partagée dans un historique de chat) → régénérer dans Neon et mettre à jour `frontend/.env.local`.
2. **Aucun `SUPERADMIN` créé** dans Neon → impossible de tester `/admin` tant que `pnpm.cmd db:make-superadmin <email>` n’est pas exécuté.
3. **Validation build de production** (`pnpm.cmd build`) + suite complète `pnpm.cmd test` après Vague 2.

### Priorité P1 — Bugs / écarts techniques à corriger avant lancement V1
4. **`viewsCount` non incrémenté en SSR** sur `/transitaires/[slug]` (la page lit Prisma directement au lieu d’incrémenter).
5. **Persistance `/onboarding`** : les corridors choisis restent en mémoire locale (non sauvegardés en base).
6. **Redirection `useUser()`** du starter pointe vers `/login` au lieu de `/connexion`.
7. **Tests unitaires manquants** pour les 10 routes API TranziLink.
8. **CRUD incomplets** : réponse/acceptation de devis (`PATCH /api/quotes/[id]`), édition/suppression de route (`PATCH/DELETE /api/pro/routes/[id]`), création d’un nouveau colis `Shipment` depuis `/pro`, favoris (`Favorite`), soumission d’avis (`POST /api/reviews`).
9. **Hook Husky sous Windows** : les commits précédents ont utilisé `--no-verify` après vérification manuelle (`pnpm.cmd`).

### Priorité P2 — Intégrations externes & fonctionnalités reportées (validation requise)
10. **Paiements réels** : **`moneriz.com`** (XOF) en attente de la documentation officielle + prestataire **carte bancaire MRU** à choisir.
11. **E-mails réels (`RESEND_API_KEY`)** : les codes de vérification `/inscription` restent en base `VerificationCode` / `EmailJob`.
12. **Temps réel (`Ably`)** sur `/messages` (le chat persisté fonctionne déjà).
13. **Uploads Cloudinary** (logos, justificatifs KYC, pièces jointes messagerie).
14. **Upstash Redis** (rate-limit distribué / verrous multi-instances).
15. **Tests visuels multi-écrans** (`375px`, `768px`, `1280px`), **PWA Android** et **déploiement Vercel**.

## 6. Divergences majeures à faire valider par le fondateur

1. **Modèle d’abonnements :**
   - **Actuel (base + code V1/V2)** : `BASIC` (500 MRU) / `PRO` (9 500 MRU) / `PREMIUM` (10 500 MRU).
   - **Nouvelle vision fondateur** : `FREE` / `PRO` / `ENTREPRISE` + **essai PRO de 14 jours** pour clients et prestataires.
   - **Règle suivie :** aucune modification de plan, prix ou ligne `Subscription` avant validation explicite.
2. **Architecture métier Transitaire + GP / Groupage :**
   - Voir le document complet [TRAZILINK_GP_GROUPAGE_ADDENDUM.md](TRAZILINK_GP_GROUPAGE_ADDENDUM.md) pour la proposition de schéma 100 % compatible sans perte de données.

# Addendum Produit & Architecture — TranziLink Transitaire + GP / Groupage

> Statut : **Proposition de référence (aucune migration DB appliquée avant validation explicite du fondateur).**

## 1. Nouvelle vision produit

TranziLink devient une plateforme africaine complète reliant les **clients** et les **professionnels de la logistique** autour de **2 parcours clairs** :

- **Parcours A — Trouver un transitaire**
  Achats e-commerce et importations depuis **Alibaba, AliExpress, SHEIN, Amazon, Temu, Shopify** et autres fournisseurs internationaux.
- **Parcours B — Trouver un GP / groupage**
  Envoi et réception de colis entre particuliers, diaspora et e-commerçants sur les corridors :
  Chine → Mauritanie · France → Mauritanie · États-Unis → Mauritanie · Sénégal → Mauritanie · Mauritanie → Sénégal.

## 2. Architecture des comptes (exactement 3 types)

**Aucun rôle utilisateur GP séparé.**

| Rôle métier | Description | Stockage compatible |
|---|---|---|
| `CLIENT` | Particulier, e-commerçant, importateur ou diaspora | `User` (`accountType = "CLIENT"`) |
| `PRESTATAIRE` | Peut exercer **Transitaire uniquement**, **GP uniquement**, ou **Transitaire + GP** | `User` (`accountType = "PRESTATAIRE"`) + profil `ProviderProfile` (`ForwarderProfile` actuel conservé et étendu) |
| `ADMIN` / `SUPERADMIN` | Équipe TranziLink (validation KYC, modération, facturation, audit) | `User.role = "ADMIN" \| "SUPERADMIN"` (invariant `CLAUDE.md` préservé) |

Un même prestataire peut posséder **plusieurs agences/entrepôts, corridors, activités et grilles tarifaires**.

## 3. Séparation stricte : Activités ≠ Modes de transport ≠ Corridors

- **Activités professionnelles (`ProviderActivity`) :**
  `TRANSIT_INTERNATIONAL` · `GP_GROUPAGE` · `LOCAL_DELIVERY` · `STORAGE` · `ORDER_PREP` · `VALUE_ADDED_SERVICE`
- **Modes de transport (`TransportMode`) :**
  `AIR` · `MARITIME_LCL` · `MARITIME_FCL` · `ROAD` · `MULTIMODAL` · personnalisé
  *(Rappel : `MARITIME_LCL` ≠ `GP_GROUPAGE`.)*
- **Corridors origine → destination :** indépendants des activités (ex. `Guangzhou → Nouakchott`, `Paris → Nouakchott`, `Dakar → Nouakchott`, `New York → Nouakchott`).

## 4. Tarifs libres & devis

Chaque prestataire choisit librement :
- Unité : `KG` · `CBM` (m³) · `PARCEL` (colis) · `FLAT` (forfait) · `QUOTE_ONLY` (sur devis personnalisé)
- Paramètres : minimum facturable, frais annexes, assurance, douane incluse ou non, délais estimés, jours de départ, conditions de paiement.
- **Aucun tarif universel imposé.**

## 5. Workflows de suivi des colis (sans faux GPS)

Le suivi simple V1 existant (`Shipment` + `ShipmentEvent` avec code `TZL-...`) est conservé et enrichi de `workflowType`:

- **`TRANSITAIRE` :**
  `SUPPLIER_ORDER` → `WAREHOUSE_RECEIVED` → `PREPARATION` → `SHIPPED` → `IN_TRANSIT` → `ARRIVED` → `CUSTOMS` → `AGENCY` → `PICKED_UP`
- **`GP_GROUPAGE` :**
  `PARCEL_ANNOUNCED` → `COLLECTED_OR_DROPPED` → `GP_RECEIVED` → `CONSOLIDATING` → `GROUPAGE_CLOSED` → `SHIPPED` → `IN_TRANSIT` → `HUB_ARRIVED` → `DELIVERED_OR_PICKED_UP` → `RECEIPT_CONFIRMED`

Chaque événement conserve : horodatage, lieu, commentaire et justificatif optionnel (URL Cloudinary quand activé).

## 6. Expérience mobile (5 sections) & multilingue

- **Client mobile (5 onglets) :** `Accueil` (affiche les 2 parcours Transitaire + GP) · `Explorer` · `Mes colis` · `Facturation` · `Profil`
- **Prestataire mobile (5 onglets) :** `Accueil` · `Activités` · `Colis` · `Facturation` · `Profil`
- **Langues cibles :** Français (défaut), Anglais, **Arabe avec RTL réel** (`dir="rtl"`).

## 7. Divergence des abonnements (validation requise)

| Actuel en base Neon & PRD V1 | Nouvelle vision fondateur |
|---|---|
| `BASIC` : 500 MRU / mois | `FREE` (gratuit) |
| `PRO` : 9 500 MRU / mois | `PRO` (+ **essai gratuit 14 jours** clients & prestataires) |
| `PREMIUM` : 10 500 MRU / mois | `ENTREPRISE` |

**Plan de migration compatible proposé (sans perte de données) :**
- Conserver `Subscription.plan` existant jusqu’à validation finale des **prix exacts** de `FREE`, `PRO` et `ENTREPRISE`.
- Ajouter deux colonnes **optionnelles** : `trialStartsAt DateTime?`, `trialEndsAt DateTime?`.
- Mapper `BASIC → FREE` ou `PRO` et `PREMIUM → ENTREPRISE` via une migration de données explicite **uniquement après feu vert du fondateur**.

## 8. Paiements modulaires (`moneriz.com` + Carte MRU)

- **FCFA / XOF :** **`moneriz.com`** (API + webhooks signés — *jamais confondu avec Moneroo*). Aucun endpoint inventé : en attente de la documentation officielle.
- **MRU (Mauritanie) :** **carte bancaire uniquement**.
- Architecture prête : créer les adaptateurs dans `frontend/src/lib/server/payments/` derrière l’interface `PaymentProvider` existante (`raw-body` HMAC + outbox + idempotence).

## 9. Proposition de schéma Prisma compatible (NON APPLIQUÉE)

Ajouter **en extension non destructive** (aucune table supprimée, les 6 transitaires actuels continuent de fonctionner) :

- Sur `User` : `accountType String @default("CLIENT") // CLIENT | PRESTATAIRE | ADMIN` + `preferredLocale String @default("fr") // fr | en | ar`
- Sur `ForwarderProfile` (réutilisé comme profil prestataire unifié) : `activities String[] @default(["TRANSIT_INTERNATIONAL"])`
- Nouvelle table `ProviderAgency` (multi-agences / entrepôts par prestataire)
- Sur `ForwarderRoute` : `activity String @default("TRANSIT_INTERNATIONAL")`, `agencyId String?`, `pricingModel String @default("UNIT") // UNIT | FLAT | QUOTE_ONLY`, `extraFeesNote String?`, `insuranceIncluded Boolean @default(false)`, `paymentTerms String?`
- Sur `Shipment` : `workflowType String @default("TRANSITAIRE") // TRANSITAIRE | GP_GROUPAGE`, `agencyId String?`
- Sur `ShipmentEvent` : `proofUrl String?`
- Sur `Subscription` : `trialStartsAt DateTime?`, `trialEndsAt DateTime?`

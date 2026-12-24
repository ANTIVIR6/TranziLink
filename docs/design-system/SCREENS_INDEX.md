# Index des écrans Stitch — TranziLink

Tous les écrans de référence extraits depuis `System dising Tranzilink by Stich.zip` se trouvent dans :
`docs/design-system/extracted/stitch_tranzilink_logistics_marketplace_design/`

Chaque dossier contient :
- `code.html` : le code HTML/Tailwind exact généré par Stitch
- `screen.png` : la capture visuelle de référence (à reproduire à l'identique)

## Tableau de correspondance (Stitch ↔ PRD ↔ Routes Next.js)

| # | Dossier Stitch | Format | Page PRD | Route Next.js cible | Statut / Note |
|---|---|---|---|---|---|
| 1 | `tranzilink_official_dynamic_landing` | Web | Page 1 — Landing publique | `/` | À construire |
| 2 | `tranzilink_mobile_official_dynamic_landing` | Mobile | Page 1 — Landing (responsive) | `/` | À construire (responsive) |
| 3 | `tranzilink_comparateur_de_transitaires` | Web | Page 2 — Recherche & listing | `/transitaires` | À construire |
| 4 | `tranzilink_comparateur_mobile` | Mobile | Page 2 — Recherche (responsive) | `/transitaires` | À construire |
| 5 | `tranzilink_carte_transitaire_mobile` | Mobile | Page 3 — Profil public transitaire | `/transitaires/[slug]` | À construire (adapter aussi desktop) |
| 6 | `tranzilink_connexion_inscription` | Web | Page 4 / 10 — Connexion & inscription | `/connexion`, `/inscription` | À construire (connecté à `/api/auth/*`) |
| 7 | `tranzilink_connexion_inscription_mobile` | Mobile | Page 4 / 10 — Auth (responsive) | `/connexion`, `/inscription` | À construire |
| 8 | `tranzilink_mobile_onboarding_1_bienvenue` | Mobile | Onboarding (1/3) | `/onboarding` | À construire |
| 9 | `tranzilink_mobile_onboarding_2_profil` | Mobile | Onboarding (2/3) | `/onboarding` | À construire |
| 10 | `tranzilink_mobile_onboarding_3_corridors` | Mobile | Onboarding (3/3) | `/onboarding` | À construire |
| 11 | `tranzilink_demande_de_devis_r_servation` | Web | Page 6 — Demande de devis | `/devis/nouveau` | À construire |
| 12 | `tranzilink_devis_r_servation_mobile` | Mobile | Page 6 — Demande de devis (responsive) | `/devis/nouveau` | À construire |
| 13 | `tranzilink_messagerie_directe` | Web | Pages 7 & 15 — Messagerie interne | `/messages` | À construire (temps réel via Ably) |
| 14 | `tranzilink_messagerie_mobile` | Mobile | Pages 7 & 15 — Messagerie (responsive) | `/messages` | À construire |
| 15 | `tranzilink_espace_transitaire` | Web | Pages 11, 12, 13, 14 — Dashboard transitaire | `/pro` | À construire |
| 16 | `tranzilink_pro_espace_transitaire_mobile` | Mobile | Pages 11-14 — Dashboard transitaire (responsive) | `/pro` | À construire |
| 17 | `tranzilink_pro_abonnement_paiement_web` | Web | Pages 9, 10, 16 — Offres & paiement | `/pro/abonnement` | ✅ Prix MVP validés : 500 / 9 500 / 10 500 MRU |
| 18 | `tranzilink_pro_abonnement_paiement_mobile` | Mobile | Pages 9, 10, 16 — Paiement (responsive) | `/pro/abonnement` | ✅ Prix MVP validés : 500 / 9 500 / 10 500 MRU |
| 19 | `tranzilink_admin_gestion_des_utilisateurs_web` | Web | Pages 17, 18, 19, 20 — Back-office admin | `/admin` | À construire (connecté à `/api/admin/*`) |
| 20 | `tranzilink_admin_gestion_des_utilisateurs_mobile` | Mobile | Pages 17-20 — Admin (responsive) | `/admin` | À construire |
| 21 | `tranzilink_d_tail_exp_dition_douane` | Web | Hors scope V1 (suivi expédition) | `/suivi/[id]` | ⚠️ **À valider** : V1 manuel ou V2 ? |
| 22 | `tranzilink_suivi_mobile` | Mobile | Hors scope V1 (suivi mobile) | `/suivi/[id]` | ⚠️ **À valider** : V1 manuel ou V2 ? |

## Points d'arbitrage PRD ↔ Stitch

1. **Tarifs & plans transitaires :**
   - PRD : 3 plans payants — **Basique 500 MRU**, **Pro 1 200 MRU**, **Premium 2 500 MRU** (+ prix barrés).
   - Stitch : 2 plans — **Gratuit 0 MRU** et **Premium Pro 11 900 MRU/mois**.
2. **Suivi des expéditions & douane :**
   - PRD section 8 : classé **Hors scope V1** (prévu V2).
   - Stitch : inclut 2 écrans dédiés (`tranzilink_d_tail_exp_dition_douane` et `tranzilink_suivi_mobile`).

# Banani / Stitch implementation status — TranziLink

Last updated: 2026-12-23
Design source: `docs/design-system/extracted/stitch_tranzilink_logistics_marketplace_design/` (22 HTML + PNG screens, adapted mobile-first in Next.js 16 + Tailwind v4).

## Done
- [x] `landing` (`tranzilink_official_dynamic_landing` + mobile) → `/`
- [x] `comparateur` (`tranzilink_comparateur_de_transitaires` + mobile) → `/transitaires`
- [x] `profil-transitaire` (`tranzilink_carte_transitaire_mobile` + desktop) → `/transitaires/[slug]`
- [x] `suivi-v1` (`tranzilink_suivi_mobile` + `tranzilink_d_tail_exp_dition_douane`) → `/suivi`
- [x] `pro-plans` (`tranzilink_pro_abonnement_paiement_web` adapté 3 plans MVP) → `/pro`

## In progress
- *(prêt pour la vague 2 : auth, devis, messagerie, dashboard pro, admin)*

## Pending (prochaines vagues)
- `connexion-inscription` → `/connexion`, `/inscription`
- `onboarding` (3 étapes) → `/onboarding`
- `demande-de-devis` → `/devis/nouveau`
- `messagerie` → `/messages` (temps réel via Ably)
- `espace-transitaire` → `/pro`
- `abonnement-paiement` → `/pro/abonnement` (Carte MRU + **Moneriz.com** XOF ; prix 500 / 9 500 / 10 500 MRU)
- `admin` → `/admin`

## Confirmed decisions
- Prix MVP : Basique 500 MRU · Pro 9 500 MRU · Premium 10 500 MRU / mois
- Paiements : Carte bancaire (Mauritanie MRU) · **Moneriz.com** (FCFA / XOF)
- Suivi d'expéditions : version simple V1 incluse (mise à jour manuelle par transitaire)
- Zéro noir pur (`#16324A` base maritime, `#FFFC00` jaune Snap, `#FF9900` orange Amazon)

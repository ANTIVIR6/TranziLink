# Banani / Stitch implementation status — TranziLink

Last updated: 2026-12-24
Design source: `docs/design-system/extracted/stitch_tranzilink_logistics_marketplace_design/` (22 HTML + PNG screens, adapted mobile-first in Next.js 16 + Tailwind v4).

## Done
- [x] `landing` (`tranzilink_official_dynamic_landing` + mobile) → `/`
- [x] `comparateur` (`tranzilink_comparateur_de_transitaires` + mobile) → `/transitaires`
- [x] `profil-transitaire` (`tranzilink_carte_transitaire_mobile` + desktop) → `/transitaires/[slug]`
- [x] `suivi-v1` (`tranzilink_suivi_mobile` + `tranzilink_d_tail_exp_dition_douane`) → `/suivi`
- [x] `connexion` (`tranzilink_connexion_inscription` + mobile) → `/connexion`
- [x] `inscription` (signup + 8-char email verification) → `/inscription`
- [x] `onboarding` (3 étapes Stitch) → `/onboarding`
- [x] `demande-de-devis` (`tranzilink_demande_de_devis_r_servation` + mobile) → `/devis/nouveau`
- [x] `messagerie` (`tranzilink_messagerie_directe` + mobile) → `/messages`
- [x] `espace-transitaire` (`tranzilink_espace_transitaire` + mobile + plans MVP) → `/pro`
- [x] `admin` (`tranzilink_admin_gestion_des_utilisateurs_web` + mobile) → `/admin`

## Next (branchages externes / finitions)
- Connecter les clés API **`moneriz.com`** (FCFA / XOF) et la **carte bancaire MRU** dès réception des documentations/clés.
- Temps réel **Ably** sur `/messages` (le chat persisté dans Neon fonctionne déjà).
- Manifest **PWA** Android + déploiement **Vercel** relié à `ANTIVIR6/TranziLink`.

## Confirmed decisions
- Prix MVP : Basique 500 MRU · Pro 9 500 MRU · Premium 10 500 MRU / mois
- Paiements : Carte bancaire (Mauritanie MRU) · **Moneriz.com** (FCFA / XOF)
- Suivi d'expéditions : version simple V1 incluse (mise à jour manuelle par transitaire)
- Zéro noir pur (`#16324A` base maritime, `#FFFC00` jaune Snap, `#FF9900` orange Amazon)

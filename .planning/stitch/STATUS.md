# Stitch implementation status — TranziLink

Last updated: 2026-12-25
Status: **En attente du nouveau PRD et du nouveau Design System Stitch (via MCP).**

> L’ancienne version des écrans Stitch poussée sur GitHub (23–24 déc. 2026) reste archivée dans `docs/design-system/extracted/` et listée ci-dessous pour référence uniquement.

## Existant sur `origin/main` (`af59523`) — avant nouveau PRD / nouveau Stitch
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

## Prochaines étapes
- Recevoir le **nouveau PRD** validé par le fondateur.
- Recevoir le **nouveau Design System Stitch** via **Stitch MCP**.
- Planifier l’adaptation des pages / schémas sans perte de données Neon (voir `TRAZILINK_RECOVERY_AUDIT.md` et `TRAZILINK_GP_GROUPAGE_ADDENDUM.md`).

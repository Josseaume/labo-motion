# Trucs stylés

Une réserve d'éléments graphiques récupérés d'autres projets, gardés ici comme **source d'inspiration**.
Rien de ce dossier n'est branché sur la page du labo : `npm run dev` et `npm run build` ne le lisent pas.

Contrairement aux spécimens de `src/`, ce code n'est **pas** réécrit à la main et il a des dépendances
(Tailwind CSS, `framer-motion`, `styled-components`, `react-spring`, `clsx`, `tailwind-merge`, `simplex-noise`…).
Pour réutiliser un élément dans le labo : le réécrire sans dépendance, façon `SPEC-XX`.

## `sportracker/`

Interface du projet **Sportracker** (appli de suivi sport + nutrition, 2024), reprise du dépôt
[`elishab60/sportracker_VBETA`](https://github.com/elishab60/sportracker_VBETA) (commit `370b634`).
Seule la partie visuelle a été gardée : pas de backend, pas d'authentification, pas de fichier `.env`.

| Dossier | Contenu |
|---|---|
| `components/magicui/` | 20 composants [Magic UI](https://magicui.design) (licence MIT) : animated beam, bento grid, border beam, marquee, meteors, neon gradient card, retro grid, shimmer / shiny button, shine border, sparkles text, text reveal, word pull up, word rotate, gauge circle, dot pattern… |
| `components/ui/` | bouton de base et fond en spirale (`simplex-noise`) |
| `components/UserForm/` | formulaire en plusieurs étapes : sélecteurs de taille et de poids, interrupteur, barre de progression, textes en fondu |
| `components/pages/` | pages complètes (accueil, fonctionnalités, FAQ, histoire, tableau de bord, connexion) |
| `components/*.tsx` | en-tête, menu burger animé, pied de page, démos (notifications, jauge, marquee, vitesse au défilement), transition de page |
| `images/` | logos, maquettes iPhone, captures et vidéo de démo |
| `index.css`, `App.css` | styles globaux et animations CSS |
| `lib/utils.ts` | l'utilitaire `cn()` attendu par les composants Magic UI |

Crédits : interface Sportracker par elisha bajemon et Arthur Josseaume ; composants Magic UI sous licence MIT.

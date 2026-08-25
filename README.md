# ⚗️ Labo Motion

Un laboratoire d'effets UI animés, reconstruits **from scratch** en React — zéro
bibliothèque d'animation, zéro dépendance au-delà de React lui-même.

Douze « spécimens » présentés à la suite sur une seule page, chacun étiqueté
`SPEC-XX` comme un échantillon de labo :

| Spécimen | Effet | Technique principale |
|---|---|---|
| SPEC-00 | Hero aurora + sheen + scramble | canvas basse résolution + `blur()` CSS, `background-clip: text` |
| SPEC-01 | Dot Field | canvas, répulsion du curseur, lerp |
| SPEC-02 | Typo vivante (shiny, gradient, wave, typewriter, scramble) | dégradés animés, spans décalés, `setTimeout` |
| SPEC-03 | Cartes spotlight | variables CSS `--mx/--my` + `radial-gradient` |
| SPEC-04 | Carte tilt 3D | `perspective`, `rotateX/Y`, plans `translateZ` |
| SPEC-05 | Boutons (shimmer, border beam, magnétique, néon) | `conic-gradient` tournant, aimantation JS |
| SPEC-06 | Marquee infini croisé | animation `translateX`, `mask-image` |
| SPEC-07 | Météores | pseudo-éléments, délais aléatoires |
| SPEC-08 | Orbites | rotation + contre-rotation, 100 % CSS |
| SPEC-09 | Magnet Lines | canvas, `atan2` vers le curseur, inertie |
| SPEC-10 | Dock façon macOS | courbe en cloche sur la distance au curseur |

Plus un **curseur blob** global qui traîne derrière la souris.

## Lancer

```bash
npm install
npm run dev
```

## Notes

- `prefers-reduced-motion` est respecté partout (boucles rAF coupées, curseur masqué).
- Les canvas tournent en basse résolution quand c'est possible pour rester fluides.
- Inspiré des concepts de [React Bits](https://reactbits.dev) (MIT) — tout le code
  ici est réécrit à la main.
- Projet perso, sans but commercial.

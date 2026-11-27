# Poro Habitat Immobilier — démonstration du site web

> **Démonstration conceptuelle — site non officiel de Poro Habitat Immobilier.**
> Les biens, prix, surfaces, quartiers et visuels sont illustratifs. Coordonnées et activités issues
> d’informations publiques, **à confirmer** par l’entreprise avant toute publication officielle.

Plateforme premium pour une entreprise de Korhogo (Côte d’Ivoire) active dans l’immobilier, le foncier, la gestion,
la construction et les études de projets : accueil cinématique avec vidéo, moteur de recherche, catalogue filtrable,
fiches détaillées avec galerie plein écran, cinq univers de services, plans illustratifs,
galerie de réalisations (illustrations), page À propos, contact (WhatsApp, appel, formulaire de démonstration)
et une expérience 3D interactive d’une villa.

## Démarrage

Prérequis : Node.js 20.9 ou plus récent (testé avec Node 22).

```bash
cd poro-habitat
npm install
npm run dev          # http://localhost:3000 (développement)
npm run build        # export statique dans out/
npm start            # sert out/ sur http://localhost:3000 (comme Cloudflare Pages)
```

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production (export statique `out/`) |
| `npm start` | Prévisualisation de `out/` |
| `npm run lint` / `npm run typecheck` | Contrôles qualité (ESLint, TypeScript strict) |
| `npm test` | Tests unitaires (filtres, tri, validation du formulaire) |
| `npm run test:e2e` | Tests de bout en bout Playwright sur `out/` (après `npm run build`) |
| `npm run test:mobile` | Audit mobile Android : poids des pages, zones tactiles, textes, 3G lente (après `npm run build`) |
| `npm run render:visuals` | Régénère les visuels 3D (`public/images`) — optionnel |
| `node scripts/render/video.mjs` | Régénère les vidéos d’accueil (`public/videos`) — optionnel |

## Où modifier quoi

| Élément | Fichier |
| --- | --- |
| Téléphone, WhatsApp, adresse cartographique, horaires, activités, activation des liens réels | `src/config/business.ts` |
| Logo (remplacement par une version HD) | `public/images/brand/` + `src/config/brand.ts` |
| URL du site, indexation | `.env` (voir `.env.example`), `src/config/site.ts` |
| Biens | `src/data/properties.ts` (+ images dans `public/images/properties/`) |
| Cinq univers de services | `src/data/services.ts` |
| Plans illustratifs (SVG) | `src/components/illustrations/` (`node scripts/render/plans.mjs` pour les versions WebP) |
| Galerie « Nos réalisations » | `src/data/gallery.ts` |
| Couleurs, typographies | `src/app/globals.css` (`@theme`) |

Les images sont référencées sans suffixe (ex. `/images/properties/maison`) ; le site attend les fichiers
`maison-480.webp`, `-828`, `-1280`, `-1920`. Commande pour produire ces variantes depuis une photo :

```bash
for w in 480 828 1280 1920; do convert photo.jpg -resize ${w}x -quality 80 public/images/properties/maison-$w.webp; done
```

## Documentation

- [`documentation/RAPPORT-TEST-MOBILE.md`](documentation/RAPPORT-TEST-MOBILE.md) — test mobile Android, corrections et mesures
- [`documentation/PROJECT-REPORT.md`](documentation/PROJECT-REPORT.md) — rapport de livraison, tests, limites, éléments à confirmer
- [`documentation/INFORMATIONS-ENTREPRISE.md`](documentation/INFORMATIONS-ENTREPRISE.md) — informations publiques retrouvées, à confirmer, et contenus fictifs
- [`documentation/ARCHITECTURE.md`](documentation/ARCHITECTURE.md) — architecture et choix techniques
- [`documentation/DEPLOIEMENT.md`](documentation/DEPLOIEMENT.md) — publication sur Cloudflare Pages, pas à pas
- `documentation/captures/` — captures d’écran (ordinateur 1440 px et mobile 390 px)

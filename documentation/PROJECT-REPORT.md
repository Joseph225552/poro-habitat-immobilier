# Rapport de livraison — démonstration Poro Habitat Immobilier

*Date : 26 novembre 2026 · Statut : démonstration conceptuelle, **non publiée**, non validée par l’entreprise.*

## 1. Résumé

Site immobilier premium complet, développé dans le dossier `poro-habitat/` du dépôt. Le dépôt contenait déjà le
site d’une autre entreprise (Imprimerie Top Nord, à la racine) : **aucun de ses fichiers n’a été modifié**, et
l’historique Git est conservé. Le projet est autonome (dépendances, configuration et documentation propres).

## 2. Architecture réalisée

Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS 4, Motion, Three.js, lucide-react. Export
statique (`out/`) déployable sur Cloudflare Pages sans serveur. Détails : [`ARCHITECTURE.md`](ARCHITECTURE.md).

Dépendances d’exécution : `next`, `react`, `react-dom`, `motion`, `three`, `lucide-react`.
Développement : `typescript`, `tailwindcss`, `@tailwindcss/postcss`, `eslint`, `eslint-config-next`, types, `esbuild`
(script de rendu des visuels). `npm audit` : **0 vulnérabilité**. Non installés car injustifiés : GSAP, React Three
Fiber/Drei, Supabase, tout backend.

## 3. Pages créées

| URL | Contenu |
| --- | --- |
| `/` | Hero cinématique (vidéo + image), recherche intégrée, présentation, sélection de biens, services interactifs, expérience 3D, terrains (parallaxe), approche, galerie, contact |
| `/biens` | Catalogue : 6 catégories, filtres avancés (transaction, type, quartier, prix min/max, chambres, surface), tri, filtres actifs, état vide + réinitialisation, tiroir de filtres mobile |
| `/biens/[slug]` | 10 fiches : galerie (mosaïque / carrousel tactile / plein écran), caractéristiques, équipements, description, WhatsApp/appel/visite préremplis, biens similaires, barre d’action mobile |
| `/services` | 6 services en sections éditoriales alternées, demande d’informations et WhatsApp par service |
| `/realisations` | Galerie filtrable (6 catégories) avec visionneuse, mentions « Illustration conceptuelle » / « Inspiration architecturale » |
| `/a-propos` | Présentation, vision, mission, services, approche, engagement, contact, note sur la démonstration |
| `/contact` | 4 actions (appeler, WhatsApp, renseignements, visite), coordonnées, formulaire de démonstration |
| 404, `sitemap.xml`, `robots.txt`, icônes, Open Graph | |

## 4. Fonctionnalités opérationnelles

- Navigation desktop (en-tête intelligent qui se masque/réapparaît) et mobile (panneau latéral, piège du focus, Échap).
- Recherche de l’accueil : nombre de résultats en direct, transmission au catalogue via l’URL ; fonctionne sans JavaScript.
- Catalogue : filtrage et tri réels sur les données de démonstration, état partagé dans l’URL.
- Galerie plein écran : glisser tactile, flèches clavier, miniatures, fermeture accessible, transitions.
- WhatsApp : liens `wa.me` avec message personnalisé (général, par bien avec référence, par service, visite) —
  **jamais envoyé automatiquement**. Appel : lien `tel:`. Bouton flottant sur toutes les pages.
- Interrupteur `liveContactLinks` (`src/config/business.ts`) : à `false`, les boutons affichent une fenêtre
  explicative au lieu d’ouvrir WhatsApp/le téléphone.
- Formulaire : validation (nom, téléphone ivoirien ou international, type, message), résumé d’erreurs accessible,
  préremplissage depuis une fiche, confirmation. **Aucune donnée envoyée ni stockée** (vérifié par test).
- Expérience 3D : rotation, zoom limité, 4 points de vue animés, vue initiale, présentation progressive, chargement à la
  demande, adaptation aux appareils modestes, repli image si WebGL est absent ou en erreur.
- Vidéo d’accueil : paysage/portrait, muette, image d’attente, bouton pause ; non chargée en mouvement réduit, en mode
  économie de données ou en 2G/3G ; sur téléphone, téléchargée seulement après la première interaction.
- Animations : apparitions au défilement, séquence d’entrée du hero (CSS), parallaxe discrète, micro-interactions ;
  `prefers-reduced-motion` respecté.

## 5. Tests effectués et résultats

Tous exécutés le 26/11/2026 sur le build de production.

| Contrôle | Commande | Résultat |
| --- | --- | --- |
| TypeScript strict | `npm run typecheck` | ✅ 0 erreur |
| Lint (ESLint Next.js) | `npm run lint` | ✅ 0 erreur, 0 avertissement |
| Tests unitaires (filtres, tri, URL, validation) | `npm test` | ✅ 14/14 |
| Build de production | `npm run build` | ✅ 22 pages statiques |
| Tests de bout en bout Playwright | `npm run test:e2e` | ✅ **68/68** |
| Audit de dépendances | `npm audit` | ✅ 0 vulnérabilité |

Les 68 contrôles de bout en bout comprennent :
- **56** combinaisons page × résolution (8 pages × 360×800, 375×812, 390×844, 412×915, 768×1024, 1366×768, 1440×900) :
  statut 200, **aucun débordement horizontal**, **aucune image cassée**, un seul `h1`, **aucune erreur console** ;
- menu mobile, recherche → catalogue, catégories/filtres/tri/état vide/réinitialisation, galerie plein écran,
  liens WhatsApp et téléphone, préremplissage de la demande de visite, formulaire (erreurs puis confirmation, aucune
  requête réseau, aucun stockage), 3D (chargement + changement de vue), repli sans WebGL, filtre de la galerie,
  mentions de démonstration, page 404, validité de tous les liens internes.

### Lighthouse 13.6 (Chromium headless, serveur local avec compression gzip comme Cloudflare)

« mobile » = profil Lighthouse par défaut (4G lente simulée, processeur ralenti ×4).

| Page | Profil | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | mobile | 89 | 100 | 100 | 69 | 3.5 s | 0 | 150 ms |
| `/` | desktop | 100 | 100 | 100 | 69 | 0.7 s | 0 | 0 ms |
| `/biens` | mobile | 92 | 100 | 100 | 69 | 3.3 s | 0 | 100 ms |
| `/biens` | desktop | 100 | 100 | 100 | 69 | 0.7 s | 0 | 0 ms |
| `/biens/villa-contemporaine-piscine` | mobile | 89 | 100 | 100 | 69 | 3.6 s | 0 | 100 ms |
| `/biens/villa-contemporaine-piscine` | desktop | 100 | 100 | 100 | 69 | 0.8 s | 0 | 0 ms |
| `/services` | mobile | 100 | 100 | 100 | 69 | 0.9 s | 0 | 80 ms |
| `/services` | desktop | 100 | 100 | 100 | 69 | 0.8 s | 0 | 0 ms |
| `/realisations` | mobile | 91 | 100 | 100 | 69 | 3.4 s | 0 | 110 ms |
| `/realisations` | desktop | 100 | 100 | 100 | 69 | 0.7 s | 0 | 0 ms |
| `/a-propos` | mobile | 100 | 100 | 100 | 69 | 0.9 s | 0 | 80 ms |
| `/a-propos` | desktop | 99 | 100 | 100 | 69 | 0.9 s | 0 | 10 ms |
| `/contact` | mobile | 100 | 100 | 100 | 69 | 0.8 s | 0 | 90 ms |
| `/contact` | desktop | 100 | 100 | 100 | 69 | 0.2 s | 0 | 0 ms |

Lecture :
- **SEO 69 est volontaire** : la démonstration est en `noindex` (balise robots + en-tête). Le seul audit en échec
  est « la page est bloquée de l’indexation ». Les titres, descriptions, URL canoniques, sitemap et textes
  alternatifs sont en place.
- **LCP mobile** : 0,8–0,9 s sur les pages sans grande image ; 3,3–3,6 s sur l’accueil, le catalogue, les fiches et la
  galerie, où l’élément LCP est une grande image. L’objectif de 2,5 s n’est **pas atteint** sur ces 4 pages dans cette
  simulation 4G lente ; il l’est largement sur ordinateur (0,7–0,8 s). Piste : servir une variante 640 px aux écrans
  mobiles et précharger seulement l’image adaptée.
- Une première mesure était trop optimiste (fondu de page qui masquait l’image) : ce fondu a été supprimé pour que
  les chiffres ci-dessus soient fidèles.

## 6. Problèmes détectés et corrigés

1. Le projet existant à la racine était englobé par Turbopack → racine fixée (`turbopack.root`).
2. Conflits de classes `hidden`/`inline-flex` (double logo et bouton visibles sur mobile) → variantes `max-*:hidden`.
3. Visualiseur 3D : variables utilisées avant leur déclaration → plantage (le repli image fonctionnait) ; corrigé.
4. Sur appareil modeste, la rotation automatique monopolisait le processeur → désactivée hors appareils confortables.
5. Animations d’entrée en JavaScript : contenu masqué jusqu’au chargement des scripts (LCP mobile 7–9 s) → passage en CSS.
6. La vidéo devenait l’élément LCP sur mobile → chargement différé à la première interaction (économise aussi les données).
7. Contrastes insuffisants du gris `#777777` sur petits textes → gris `#5f5f5f` (accessibilité 96 → 100).
8. Bouton WhatsApp flottant qui masquait les actions du premier écran → apparition après un léger défilement.
9. Grille du pied de page, marge de la galerie défilante, retours à la ligne des prix, visuels mal cadrés corrigés.

## 7. Éléments fictifs (démonstration)

- **Les 10 biens** (`src/data/properties.ts`) : titres, prix, surfaces, quartiers, caractéristiques, descriptions.
  Chacun porte la mention « EXEMPLE DE DÉMONSTRATION — BIEN NON CONFIRMÉ ».
- **Tous les visuels** (136 fichiers WebP, 2 vidéos) : rendus 3D originaux générés par `scripts/render/`. Ils ne
  représentent ni des biens de l’agence, ni des réalisations, ni le travail d’un tiers. Les banques d’images
  (Unsplash, Pexels, Wikimedia) étaient inaccessibles depuis l’environnement de développement ; les rendus 3D évitent
  aussi toute question de droits.
- La galerie « Nos réalisations » ne contient que des illustrations conceptuelles.
- Les textes « Vision », « Mission », « Approche » et « Engagement » sont des formulations neutres à valider.
- **Aucun** témoignage, avis, note, chiffre, date de création, effectif, certification, partenariat ou garantie
  n’a été inventé. Aucun réseau social n’est affiché.

## 8. Éléments à confirmer avec l’entreprise

| Élément | Valeur actuelle | Où |
| --- | --- | --- |
| Téléphone / WhatsApp | +225 07 07 70 90 33 (public, non vérifié) | `src/config/business.ts` |
| Liens de contact actifs | `liveContactLinks: true` | idem |
| Activités | liste recensée publiquement | idem |
| Adresse, horaires, e-mail | non renseignés | idem |
| Réseaux sociaux | aucun | idem |
| Logo | fichier fourni (matriciel, faible netteté) — **une version HD ou vectorielle est souhaitable** | `public/images/brand/`, `src/config/brand.ts` |
| Textes « À propos » | neutres | `src/app/a-propos/page.tsx` |

Le logo est intégré tel que transmis (`logo-poro-habitat.webp`, conversion sans perte). Seule une copie aux marges
recadrées est utilisée dans l’en-tête, sans modification du symbole, des proportions ni des couleurs. Le fichier
n’ayant pas de transparence (fond `#fbfbfb`), il est toujours posé sur un fond clair.

## 9. Limites restantes

- Le formulaire ne transmet rien (voulu pour la démonstration). Il faudra un service d’envoi choisi par l’entreprise.
- Pas de carte interactive : aucune adresse confirmée.
- Visuels de synthèse au style « maquette architecturale » : ils devront être remplacés par de vraies photographies
  des biens et des réalisations.
- Galerie mobile des fiches : carrousel à défilement natif (le glisser animé est disponible dans la visionneuse).
- Tests réalisés en Chromium (émulation des résolutions) ; un contrôle manuel sur un vrai téléphone Android et sur
  Safari iOS reste recommandé.
- Données structurées `RealEstateAgent` prêtes mais désactivées tant que `contactVerified` est `false`.
- **Aucun déploiement n’a été effectué.**

## 10. Passage en production

1. Faire valider la démonstration et confirmer les informations du §8.
2. Remplacer biens, visuels et textes par les contenus réels (voir le README, « Où modifier quoi »).
3. Fournir le logo en haute définition.
4. Retirer les mentions de démonstration et passer `contactVerified` à `true`.
5. Choisir et brancher un service d’envoi pour le formulaire.
6. Publier sur Cloudflare Pages ([`DEPLOIEMENT.md`](DEPLOIEMENT.md)), puis autoriser l’indexation
   (`NEXT_PUBLIC_ALLOW_INDEXING=true` et suppression de `X-Robots-Tag` dans `public/_headers`).
7. Relancer `npm run lint && npm run typecheck && npm test && npm run build && npm run test:e2e`.

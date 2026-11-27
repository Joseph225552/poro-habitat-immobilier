# Rapport de mission — Test mobile Android de Poro Habitat

> Démonstration conceptuelle — site non officiel de Poro Habitat Immobilier.
> Tests réalisés le 27 novembre 2026 sur l'export statique (`out/`), dans un navigateur Chromium sans interface
> qui simule les appareils. Aucun téléphone physique n'a été utilisé : un essai sur un vrai Android reste conseillé.

## 1. Nom du projet
Poro Habitat Immobilier — démonstration du site web (dossier `poro-habitat/`).

## 2. Objectif de la mission
Vérifier que le site reste lisible, rapide et utilisable sur les téléphones Android courants (360 px et 390 px de large)
et sur tablette (768 px), y compris avec une connexion lente, puis corriger les défauts trouvés.

## 3. Technologies utilisées
Next.js 16 (export statique), React 19, TypeScript, Tailwind CSS 4, Motion (animations), Three.js (3D à la demande).
Tests : Playwright (déjà installé), simulation réseau et processeur de Chrome (protocole DevTools), ffmpeg pour la vidéo.

## 4. Pages testées
Accueil, Nos biens, fiche d'un bien (villa), Nos services, Nos réalisations, À propos, Contact — soit 7 pages × 3 appareils
pour l'audit mobile, et 8 pages × 7 largeurs (360 à 1440 px) pour les tests de bout en bout existants.

## 5. Fonctionnalités vérifiées et ajoutées
- Nouvel audit automatique : `npm run test:mobile` (`tests/mobile/audit.mjs`). Il mesure, pour chaque page et appareil :
  poids transféré (premier affichage et après défilement complet), nombre de requêtes, débordement horizontal,
  zones tactiles trop petites (< 40 px), textes trop petits (< 11 px), images surdimensionnées, présence de la mention
  « Démonstration conceptuelle », erreurs JavaScript, et le temps d'affichage en 3G lente.
- Menu mobile, recherche, filtres, galerie plein écran, formulaire, liens WhatsApp et appel : couverts par les tests
  existants (`npm run test:e2e`), tous réussis.

## 6. Animations, vidéo et 3D (solutions de repli)
- **Vidéo d'accueil** : nouvelle version téléphone 540×960 (`villa-portrait-540.mp4`, 336 Ko au lieu de 744 Ko).
  Elle n'est téléchargée qu'au premier geste **si l'accueil est encore à l'écran**, jamais en mode économie de
  données, en 2G/3G ou avec « réduire les animations ». Elle se met en **pause quand elle sort de l'écran**
  (batterie, processeur) et reprend au retour, sauf si le visiteur l'a mise en pause.
- **3D** (déjà en place, vérifié) : jamais lancée automatiquement sur téléphone ; bouton « Lancer l'expérience 3D » ;
  image de la villa toujours affichée en dessous ; message clair si le téléphone ne gère pas la 3D.
- **Animations d'apparition** : désactivées automatiquement si le téléphone demande moins d'animations ; contenu visible
  même sans JavaScript.

## 7. Tests effectués
| Contrôle | Résultat |
| --- | --- |
| Build, ESLint, TypeScript | OK |
| Tests unitaires (`npm test`) | 17/17 |
| Tests de bout en bout (`npm run test:e2e`) | 70/70 |
| Audit mobile (`npm run test:mobile`) — 21 combinaisons page × appareil + 4 pages en 3G lente | 0 problème |
| Contrôle visuel 360 px (fil d'Ariane, pied de page, vidéo) | OK |

## 8. Problèmes rencontrés (avant corrections)
1. Vidéo d'accueil de 744 Ko sur téléphone : la moitié du poids de la page d'accueil (1,5 à 1,7 Mo au total).
2. Page « Nos réalisations » sur tablette : 1,68 Mo chargés **dès l'ouverture** ; la version affichée avant
   JavaScript demandait les images en 1920 px au lieu de 828 px.
3. Mentions « Illustration », « Exemple de démonstration — bien non confirmé » en 9,9 à 10,4 px : difficiles à lire,
   alors qu'elles sont obligatoires pour une démonstration.
4. Zones tactiles trop petites : liens du fil d'Ariane (16 px de haut), numéro de téléphone dans le pied de page et
   sur les pages À propos / Contact (19-20 px).
5. La vidéo continuait de tourner hors écran.

## 9. Problèmes corrigés
| Problème | Correction | Fichier(s) |
| --- | --- | --- |
| Vidéo lourde | Variante 540×960 pour téléphones, chargement seulement si l'accueil est visible, pause hors écran | `HeroMedia.tsx`, `public/videos/villa-portrait-540.mp4`, `scripts/render/video.mjs` |
| Galerie tablette | Même règle de taille d'image avant et après JavaScript | `realisations/page.tsx` |
| Mentions trop petites | 11 px minimum (étiquettes), 12 px (mention 3D du foncier) | `globals.css`, `Hero.tsx`, `LandFocus.tsx` |
| Zones tactiles | 44 px de hauteur tactile, sans changer l'apparence | `PageHero.tsx`, `biens/[slug]/page.tsx`, `Footer.tsx`, `BusinessDetails.tsx` |

**Gains mesurés (Ko transférés)**

| Page | Appareil | Avant | Après |
| --- | --- | --- | --- |
| Accueil (défilement complet) | Android 360 | 1 498 | 1 091 (−27 %) |
| Accueil (défilement complet) | Android 390 | 1 732 | 1 327 (−23 %) |
| Réalisations (ouverture) | Tablette 768 | 1 678 | 741 (−56 %) |
| Réalisations (défilement complet) | Tablette 768 | 1 927 | 947 (−51 %) |

## 10. Points restant à améliorer
- Logo : le fichier fourni (549 px, 11 Ko, faible netteté) est plus grand que nécessaire ; à remplacer par un logo
  HD vectoriel (SVG) fourni par l'entreprise.
- Accueil en 3G lente : premier affichage utile ≈ 4,8 s (budget 6 s) contre ≈ 3,3 s pour les autres pages ;
  acceptable mais améliorable (image d'accueil plus légère en 360 px).
- Surtitres en capitales espacées (11,5 px) conservés par choix graphique ; lisibles, mais à surveiller.
- Essai conseillé sur un vrai téléphone Android d'entrée de gamme (ex. Samsung Galaxy A) avant présentation.

## 11. État de la version mobile
Bon. Aucun débordement horizontal, toutes les zones tactiles ≥ 40 px (44 px pour les liens corrigés), mentions de
démonstration lisibles, menu, filtres, galerie et formulaire fonctionnels de 360 px à la tablette.

## 12. Performances (Android 360, 3G lente simulée : 400 kbit/s, 400 ms de latence, processeur ralenti ×4)
| Page | Premier affichage utile (LCP) | Poids au premier affichage |
| --- | --- | --- |
| Accueil | 4,8 s | 455 Ko |
| Nos biens | 3,5 s | 438 Ko |
| Fiche villa | 3,3 s | 416 Ko |
| Contact | 3,3 s | 311 Ko |

Images en WebP aux tailles adaptées (480 à 1920 px), chargement différé, 3D et vidéo chargées à la demande.

## 13. Instructions de déploiement
Inchangées (voir `DEPLOIEMENT.md`) : `npm run build` produit `out/`, à publier sur Cloudflare Pages.
Avant chaque publication : `npm run build && npm run test:e2e && npm run test:mobile`.

## 14. URL de démonstration
Aucune publication effectuée dans cette mission.

## 15. Éléments nécessaires pour la version officielle
Logo HD (idéalement SVG), photos réelles des biens et réalisations, confirmation des coordonnées, horaires et activités
par l'entreprise, et accord du fondateur avant toute publication officielle.

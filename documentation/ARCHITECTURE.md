# Architecture technique

## Pile

| Domaine | Choix | Raison |
| --- | --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript strict | Routage par fichiers, rendu statique, métadonnées SEO |
| Styles | Tailwind CSS 4 (jetons dans `@theme`) | Système graphique centralisé, CSS minimal |
| Animations | Motion (Framer Motion) en `LazyMotion` | Apparitions, transitions, glisser tactile ; `reducedMotion="user"` |
| 3D | Three.js (sans React Three Fiber) | Une seule bibliothèque de scènes partagée par le visualiseur du site **et** le script de rendu des visuels ; moins de dépendances |
| Icônes | lucide-react | Légères, cohérentes |
| Hébergement | Export statique (`output: 'export'`) | Compatible Cloudflare Pages sans adaptateur ni serveur |

GSAP n’a pas été installé : Motion et CSS couvrent tous les effets demandés (dépendance superflue évitée).
Aucun backend, aucune base de données, aucun Supabase, aucune clé d’API.

## Arborescence

```
poro-habitat/
├─ src/
│  ├─ app/                    pages (accueil, biens, biens/[slug], services, realisations, a-propos, contact),
│  │                          layout, template (transitions), sitemap, robots, icônes, 404
│  ├─ components/
│  │  ├─ layout/              DemoBar, Header, Footer, Logo, PageHero, WhatsAppFloat
│  │  ├─ navigation/          NavLink, MobileMenu
│  │  ├─ home/                Hero, HeroMedia (vidéo), HeroSearch, sections éditoriales
│  │  ├─ property/            PropertyCard, PropertyCatalog (filtres), PropertyGallery, PropertyContact
│  │  ├─ gallery/             Lightbox (plein écran), GalleryGrid
│  │  ├─ contact/             ContactLink (WhatsApp / appel), ContactForm
│  │  ├─ three/               VillaExperience (chargement paresseux, repli image)
│  │  ├─ services/            ProjectJourney (« De l’étude au chantier »)
│  │  ├─ illustrations/       PlanVilla, PlanLotissement, DevisSheet (SVG)
│  │  ├─ animations/          Reveal, MotionProvider
│  │  ├─ seo/                 JsonLd (désactivé tant que les coordonnées ne sont pas confirmées)
│  │  └─ ui/                  Button, Picture (srcset WebP), DemoTag, SectionHeading, WhatsAppIcon
│  ├─ config/                 business.ts (coordonnées), brand.ts (logo), site.ts (URL, navigation)
│  ├─ data/                   properties.ts, services.ts, gallery.ts
│  ├─ lib/                    property-filters.ts, contact.ts, contact-form.ts, format.ts
│  │  └─ three/               matériaux, textures procédurales, environnement, scènes, visualiseur
│  └─ types/
├─ public/
│  ├─ images/{brand,architecture,properties,services,og}/
│  ├─ videos/                 villa-paysage.mp4, villa-portrait.mp4 (+ posters)
│  └─ _headers                en-têtes de sécurité / cache pour Cloudflare Pages
├─ scripts/
│  ├─ render/                 génération des visuels et vidéos (Three.js dans Chromium headless)
│  ├─ serve.mjs               prévisualisation de out/
│  └─ qa/screens.mjs          captures d’écran de contrôle
├─ tests/unit, tests/e2e
└─ documentation/
```

## Visuels

Les banques d’images libres n’étant pas accessibles depuis l’environnement de développement, **tous les
visuels sont des rendus 3D originaux** produits par `scripts/render/` à partir des scènes de `src/lib/three/`
(villa, maisons, immeuble, commerces, terrains en latérite, lotissement, chantier, voirie, intérieurs, quartier). Ils sont donc
libres de droits et identifiés comme « Illustration conceptuelle 3D ». Chaque image existe en 4 largeurs WebP
(480 → 1920 px), servies via `srcset`. Les plans sont des composants SVG (nets à toute taille), également
rastérisés en WebP par `scripts/render/plans.mjs` pour les galeries.

La vidéo d’accueil (travelling en boucle de 10 s, sans son) existe en version paysage (1,1 Mo) et portrait
(0,8 Mo). Elle n’est chargée que si le visiteur n’a pas demandé de mouvement réduit, n’est pas en mode
économie de données et n’est pas sur une connexion 2G/3G ; sinon l’image fixe reste affichée.

## Expérience 3D

`VillaExperience` télécharge Three.js **uniquement** lorsque la section approche de l’écran (appareils
confortables) ou sur clic (« Lancer l’expérience 3D », mobiles et appareils modestes). Le modèle est
généré par code (aucun fichier GLB à télécharger). Garde-fous : résolution plafonnée, ombres réduites sur
appareils modestes, baisse automatique de qualité si les images par seconde chutent, rendu suspendu hors
écran, image de repli si WebGL est indisponible ou en cas d’erreur.

## Données et recherche

Les filtres (`src/lib/property-filters.ts`) sont des fonctions pures, testées. L’état de la recherche est
conservé dans l’URL (`/biens?transaction=location&type=maison&lieu=Soba&min=…&tri=prix-asc`) : les
recherches sont partageables et le formulaire de l’accueil fonctionne même sans JavaScript (GET vers `/biens`).

## Accessibilité et sobriété

Lien d’évitement, focus visible, menu et visionneuse avec piège du focus et touche Échap, libellés de
formulaires, résumé d’erreurs, `aria-live` pour les résultats, contrastes vérifiés (le gris `#777777` de la
charte est réservé aux éléments non textuels ou de grande taille ; un gris `#5f5f5f` est utilisé pour les
petits textes afin d’atteindre 4,5:1), `prefers-reduced-motion` respecté, contenu visible sans JavaScript.

import type { Service } from '../types'

/**
 * Les cinq univers d'activité de Poro Habitat Immobilier.
 * Contenus fondés sur des informations PUBLIQUES, À CONFIRMER par l'entreprise.
 * Aucune modalité contractuelle, garantie, certification ou référence n'est inventée,
 * et rien n'indique que chaque prestation est réalisée directement par l'agence.
 * Tous les visuels sont des illustrations conceptuelles (rendus 3D et plans de démonstration).
 */
const img = (path: string, alt: string) => ({ src: `/images/${path}`, alt, ratio: 16 / 9 })

export const services: Service[] = [
  {
    slug: 'immobilier',
    number: '01',
    title: 'Immobilier',
    shortTitle: 'Immobilier',
    kicker: 'Achat · Vente · Location',
    headline: 'Trouver, louer, acheter ou vendre un bien à Korhogo.',
    summary: 'Location de maisons et de magasins, achat et vente de biens et de terrains, accompagnement à chaque étape.',
    description:
      "Particuliers, familles, commerçants ou investisseurs : l'agence présente des biens à louer ou à vendre et accompagne la recherche, les visites et les échanges entre les parties, jusqu'à l'aboutissement du projet.",
    activities: ['Location de maisons', 'Location de magasins', 'Vente de biens immobiliers', 'Achat de biens immobiliers', 'Vente et achat de terrains', 'Accompagnement immobilier'],
    image: img('architecture/villa-side', 'Rendu 3D illustratif : villa contemporaine vue de côté'),
    gallery: [
      img('properties/maison-familiale-front', 'Rendu 3D illustratif : maison familiale avec véranda'),
      img('properties/magasins-rue', 'Rendu 3D illustratif : rangée de magasins avec auvent'),
      img('properties/appartements-front', 'Rendu 3D illustratif : résidence à balcons'),
    ],
  },
  {
    slug: 'foncier',
    number: '02',
    title: 'Foncier',
    shortTitle: 'Foncier',
    kicker: 'Terrains · Aménagement foncier',
    headline: 'Le terrain, première pierre de tout projet.',
    summary: 'Vente et achat de terrains, aménagement foncier, accompagnement et présentation de projets d’aménagement.',
    description:
      "Acquérir une parcelle, valoriser un terrain ou présenter un projet d'aménagement suppose de connaître la situation du foncier : accès, bornage, voiries, documents. L'agence intervient dans ces domaines ; les vérifications administratives et foncières restent indispensables avant toute transaction.",
    activities: ['Vente et achat de terrains', 'Aménagement foncier', 'Accompagnement de projets fonciers', 'Présentation de projets d’aménagement'],
    image: img('services/lotissement-aerial', 'Rendu 3D illustratif : lotissement en latérite avec lots bornés, vue aérienne'),
    gallery: [
      img('properties/terrain-residentiel-aerial', 'Rendu 3D illustratif : parcelle bornée'),
      img('services/lotissement-voie', 'Rendu 3D illustratif : voie principale bordant un lotissement'),
      img('plans/plan-lotissement', 'Plan de lotissement illustratif avec lots numérotés et bornes'),
    ],
    illustration: 'plan-lotissement',
  },
  {
    slug: 'gestion',
    number: '03',
    title: 'Gestion',
    shortTitle: 'Gestion',
    kicker: 'Propriétaires · Locataires · Acquéreurs',
    headline: 'Confier un bien et en suivre la vie, sereinement.',
    summary: 'Gestion de biens, accompagnement des propriétaires, suivi immobilier, accompagnement des locataires et acquéreurs.',
    description:
      "La gestion immobilière permet aux propriétaires de déléguer le suivi de leurs biens et aux locataires comme aux acquéreurs de disposer d'un interlocuteur identifié. Le contenu exact des prestations et leurs modalités sont à définir directement avec l'agence.",
    activities: ['Gestion de biens', 'Accompagnement des propriétaires', 'Suivi immobilier', 'Accompagnement des locataires et acquéreurs'],
    image: img('properties/appartements-angle', 'Rendu 3D illustratif : résidence contemporaine vue en angle'),
    gallery: [
      img('properties/local-angle', 'Rendu 3D illustratif : bâtiment d’angle à rez-de-chaussée vitré'),
      img('properties/interieur-salon', 'Rendu 3D illustratif : séjour lumineux'),
    ],
  },
  {
    slug: 'construction',
    number: '04',
    title: 'Construction',
    shortTitle: 'Construction',
    kicker: 'Construction · Génie civil · Réhabilitation',
    headline: 'Bâtir, consolider, redonner vie aux bâtiments.',
    summary: 'Construction, génie civil, réhabilitation et suivi de projets.',
    description:
      "Les activités recensées couvrent la construction neuve, le génie civil, la réhabilitation de bâtiments existants et le suivi de projets. Selon la nature et l'ampleur d'un chantier, l'intervention de l'agence et des autres professionnels concernés est à préciser avec elle.",
    activities: ['Construction', 'Génie civil', 'Réhabilitation', 'Suivi de projets'],
    image: img('services/construction', 'Rendu 3D illustratif : chantier de construction R+1'),
    gallery: [
      img('services/construction-aerial', 'Rendu 3D illustratif : chantier vu du ciel'),
      img('services/rehabilitation', 'Rendu 3D illustratif : maison en cours de réhabilitation'),
      img('services/amenagement', 'Rendu 3D illustratif : cour aménagée avec bassin'),
    ],
    extension: {
      title: 'Travaux publics',
      text: "Des informations publiques mentionnent également une activité de travaux publics (voirie, réseaux, ouvrages). Elle est présentée ici à titre indicatif.",
      caveat: 'Périmètre exact à confirmer par l’entreprise.',
      image: img('services/travaux-publics', 'Rendu 3D illustratif : chantier de voirie avec compacteur et balisage'),
    },
  },
  {
    slug: 'etudes-projets',
    number: '05',
    title: 'Études et projets',
    shortTitle: 'Études & projets',
    kicker: 'Plans · Devis · Conseil · Suivi',
    headline: 'Préparer un projet avant de l’engager.',
    summary: 'Élaboration de plans, préparation de devis, conseil immobilier, évaluation et accompagnement technique.',
    description:
      "Avant de construire, d'acheter ou d'investir, un projet gagne à être étudié : plans, estimation des travaux, évaluation d'un bien, conseil sur les options possibles. L'agence mentionne ces services d'études et d'accompagnement technique, dont les modalités sont à préciser avec elle.",
    activities: ['Élaboration de plans', 'Préparation de devis', 'Conseil immobilier', 'Évaluation', 'Accompagnement technique', 'Suivi de projets'],
    image: img('plans/plan-villa', 'Plan de principe illustratif d’une villa avec terrasse et bassin'),
    gallery: [
      img('plans/dossier-etude', 'Illustration d’un dossier d’étude et de devis, sans données réelles'),
      img('services/quartier', 'Rendu 3D illustratif : vue aérienne d’un quartier résidentiel'),
      img('properties/interieur-bureaux', 'Rendu 3D illustratif : plateau de bureaux aménagé'),
    ],
  },
]

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)
}

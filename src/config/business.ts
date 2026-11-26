/**
 * Coordonnées et informations de l'entreprise — SOURCE UNIQUE.
 *
 * ⚠️ Démonstration non officielle : les informations ci-dessous proviennent de sources
 * publiques recensées et DOIVENT être confirmées par Poro Habitat Immobilier avant
 * toute publication officielle. Aucune autre information n'a été inventée.
 */
export const business = {
  name: 'Poro Habitat Immobilier',
  shortName: 'Poro Habitat',
  tagline: "L'immobilier en nouvelle dimension",
  city: 'Korhogo',
  region: 'Poro',
  country: "Côte d'Ivoire",
  locationLabel: "Korhogo, Côte d'Ivoire",

  phone: {
    /** Numéro public recensé — à confirmer. */
    display: '+225 07 07 70 90 33',
    e164: '+2250707709033',
  },
  /** Numéro WhatsApp au format international sans « + » (wa.me). À confirmer. */
  whatsapp: '2250707709033',

  /**
   * `true` : les boutons Appeler / WhatsApp ouvrent réellement l'application du visiteur.
   * `false` : ils affichent une fenêtre indiquant que le contact est désactivé dans la démonstration.
   * Passer à `false` si le numéro n'a pas pu être confirmé avant une présentation publique.
   */
  liveContactLinks: true,
  /** Indique si les coordonnées ont été confirmées par l'entreprise. */
  contactVerified: false,

  /**
   * Adresse cartographique (Plus Code Google) référencée publiquement — à confirmer.
   * Elle permet d'ouvrir la position dans une application de cartes, sans adresse postale.
   */
  plusCode: 'C9PC+293, Korhogo',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=C9PC%2B293%20Korhogo',

  /**
   * Horaires publiés dans des annuaires : NON CONFIRMÉS (les sources divergent pour le lundi).
   * Ils sont toujours affichés avec la mention « à confirmer ».
   */
  openingHours: {
    published: 'Du mardi au samedi, de 8 h à 18 h',
    caveat: 'Horaires publiés dans des annuaires, à confirmer — les informations concernant le lundi divergent.',
    confirmed: false,
  },

  /** Informations non communiquées : laissées vides plutôt qu'inventées. */
  email: null as string | null,
  streetAddress: null as string | null,
  /** Réseaux sociaux : à renseigner uniquement avec des adresses confirmées. */
  socials: [] as { label: string; url: string }[],

  /**
   * Domaines d'activité issus d'informations publiques, regroupés par thème (à confirmer).
   * Ils ne signifient pas que chaque prestation est réalisée directement par l'agence.
   */
  activityGroups: [
    { id: 'immobilier', title: 'Immobilier', items: ['Location de maisons', 'Location de magasins', 'Vente de biens immobiliers', 'Achat de biens immobiliers', 'Vente et achat de terrains', 'Accompagnement immobilier'] },
    { id: 'gestion', title: 'Gestion immobilière', items: ['Gestion de biens', 'Accompagnement des propriétaires', 'Suivi immobilier', 'Accompagnement des locataires et acquéreurs'] },
    { id: 'construction', title: 'Construction et génie civil', items: ['Construction', 'Génie civil', 'Réhabilitation', 'Suivi de projets'] },
    { id: 'foncier', title: 'Aménagement et foncier', items: ['Aménagement foncier', 'Accompagnement de projets fonciers', 'Présentation de projets d’aménagement'] },
    { id: 'etudes', title: 'Études et documentation', items: ['Élaboration de plans', 'Préparation de devis', 'Conseil immobilier', 'Évaluation', 'Accompagnement technique'] },
    { id: 'travaux-publics', title: 'Travaux publics', items: ['Périmètre exact à confirmer'] },
  ],

  /** Liste à plat (compatibilité). */
  activities: [
    'Location de maisons',
    'Location de magasins',
    'Vente et achat de biens',
    'Vente et achat de terrains',
    'Gestion immobilière',
    'Construction et génie civil',
    'Réhabilitation',
    'Aménagement foncier',
    'Plans, devis et conseil',
    'Évaluation immobilière',
  ],
} as const

export const demoNotice = 'Démonstration conceptuelle — site non officiel de Poro Habitat Immobilier.'
export const demoPropertyNotice = 'EXEMPLE DE DÉMONSTRATION — BIEN NON CONFIRMÉ'
/** Mention commune à tous les domaines d'activité. */
export const activitiesNotice =
  'Domaines d’activité issus d’informations publiques, à confirmer par l’entreprise. Selon les projets, une prestation peut être assurée directement ou coordonnée avec d’autres intervenants : son organisation exacte est à préciser avec l’agence.'

export const formDemoNotice = 'Formulaire de démonstration — aucune demande réelle n’est transmise.'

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

  /** Informations non communiquées : laissées vides plutôt qu'inventées. */
  email: null as string | null,
  streetAddress: null as string | null,
  openingHours: null as string | null,
  /** Réseaux sociaux : à renseigner uniquement avec des adresses confirmées. */
  socials: [] as { label: string; url: string }[],

  /** Activités recensées publiquement (à confirmer avant usage officiel). */
  activities: [
    'Location immobilière',
    'Vente et achat de terrains',
    'Location de maisons',
    'Location de magasins et locaux commerciaux',
    'Gestion immobilière',
    'Conseil immobilier',
    'Évaluation immobilière',
    'Construction',
    'Réhabilitation',
    'Aménagement',
    'Accompagnement de projets immobiliers',
  ],
} as const

export const demoNotice = 'Démonstration conceptuelle — site non officiel de Poro Habitat Immobilier.'
export const demoPropertyNotice = 'EXEMPLE DE DÉMONSTRATION — BIEN NON CONFIRMÉ'
export const formDemoNotice = 'Formulaire de démonstration — aucune demande réelle n’est transmise.'

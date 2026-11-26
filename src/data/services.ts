import type { Service } from '../types'

/**
 * Services recensés publiquement pour Poro Habitat Immobilier (à confirmer).
 * Les textes décrivent la nature de chaque activité sans promesse de résultat,
 * garantie, certification ou chiffre non vérifié.
 */
const img = (path: string, alt: string) => ({ src: `/images/${path}`, alt, ratio: 16 / 9 })

export const services: Service[] = [
  {
    slug: 'location',
    title: 'Location immobilière',
    shortTitle: 'Location',
    kicker: 'Maisons · Appartements · Magasins · Locaux',
    summary: 'Un accompagnement dans la recherche d’un logement ou d’un local adapté à votre usage et à votre budget.',
    description:
      "Que vous cherchiez une maison familiale, un appartement, un magasin ou un local professionnel à Korhogo, l'agence peut vous aider à préciser votre besoin, à identifier des biens correspondants et à organiser les visites.",
    points: ['Définition du besoin et du budget', 'Sélection de biens correspondants', 'Organisation des visites', 'Accompagnement jusqu’à l’entrée dans les lieux'],
    image: img('properties/maison-familiale-front', 'Rendu 3D illustratif : maison familiale avec véranda'),
  },
  {
    slug: 'vente-acquisition',
    title: 'Vente et acquisition',
    shortTitle: 'Vente & achat',
    kicker: 'Acheter · Vendre',
    summary: 'Des possibilités d’achat et de vente de biens immobiliers, présentées avec clarté.',
    description:
      "Pour un projet d'acquisition comme pour la mise en vente d'un bien, l'agence peut accompagner les différentes étapes : présentation du bien, mise en relation, visites et suivi des échanges entre les parties.",
    points: ['Présentation et mise en valeur du bien', 'Mise en relation acheteurs / vendeurs', 'Organisation des visites', 'Suivi des étapes de la transaction'],
    image: img('architecture/villa-side', 'Rendu 3D illustratif : villa contemporaine vue de côté'),
  },
  {
    slug: 'terrains',
    title: 'Achat et vente de terrains',
    shortTitle: 'Terrains',
    kicker: 'Parcelles · Lotissements',
    summary: 'L’acquisition d’un terrain est souvent la première pierre d’un projet : elle mérite méthode et vérifications.',
    description:
      "L'agence intervient dans l'achat et la vente de terrains. Avant toute transaction, l'examen de la situation de la parcelle (bornage, accès, documents) est une étape essentielle que l'agence peut vous aider à organiser.",
    points: ['Recherche de parcelles selon le projet', 'Visite et repérage sur site', 'Point sur les documents à vérifier', 'Accompagnement jusqu’à la signature'],
    image: img('properties/terrain-residentiel-aerial', 'Rendu 3D illustratif : parcelle bornée en latérite'),
  },
  {
    slug: 'gestion',
    title: 'Gestion immobilière',
    shortTitle: 'Gestion',
    kicker: 'Propriétaires bailleurs',
    summary: 'Confier la gestion d’un bien pour gagner du temps et suivre sa location sereinement.',
    description:
      "Les propriétaires peuvent être accompagnés dans la gestion de leurs biens : recherche de locataires, état des lieux, suivi de la relation locative et coordination de petits travaux. Le contenu exact de la prestation est à définir avec l'agence.",
    points: ['Recherche et sélection de locataires', 'États des lieux', 'Suivi de la relation locative', 'Coordination de l’entretien'],
    image: img('properties/appartements-front', 'Rendu 3D illustratif : petite résidence de quatre niveaux'),
  },
  {
    slug: 'construction-rehabilitation',
    title: 'Construction, réhabilitation et aménagement',
    shortTitle: 'Construction',
    kicker: 'Construire · Rénover · Aménager',
    summary: 'De la construction neuve à la remise en état d’un bien existant, jusqu’à l’aménagement des espaces extérieurs.',
    description:
      "L'agence mentionne parmi ses activités la construction, la réhabilitation et l'aménagement. Ces prestations peuvent accompagner un projet depuis le terrain jusqu'à la livraison, ou redonner de la valeur à un bâtiment existant.",
    points: ['Accompagnement de projets de construction', 'Réhabilitation de bâtiments existants', 'Aménagement intérieur et extérieur', 'Suivi de projets immobiliers'],
    image: img('services/construction', 'Rendu 3D illustratif : chantier de construction en cours'),
  },
  {
    slug: 'conseil-evaluation',
    title: 'Conseil et évaluation',
    shortTitle: 'Conseil',
    kicker: 'Décider en connaissance de cause',
    summary: 'Un regard professionnel pour estimer un bien ou orienter un projet immobilier.',
    description:
      "Avant d'acheter, de vendre, de louer ou d'investir, un avis éclairé aide à décider. L'agence propose des services de conseil immobilier et d'évaluation, dont les modalités sont à préciser directement avec elle.",
    points: ['Évaluation de biens immobiliers', 'Conseil avant achat ou vente', 'Orientation de projets d’investissement', 'Accompagnement des démarches'],
    image: img('services/quartier', 'Rendu 3D illustratif : vue aérienne d’un quartier résidentiel'),
  },
]

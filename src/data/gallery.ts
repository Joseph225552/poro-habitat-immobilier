import type { GalleryCategory, GalleryItem } from '../types'

/**
 * Galerie « Nos réalisations » — ILLUSTRATIONS CONCEPTUELLES.
 * Ces images sont des rendus 3D créés pour la démonstration : elles ne représentent
 * aucune réalisation de Poro Habitat Immobilier ni d'un autre professionnel.
 * À remplacer par le véritable portfolio de l'entreprise.
 */
const img = (path: string, alt: string) => ({ src: `/images/${path}`, alt, ratio: 16 / 9 })

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: 'architecture', label: 'Architecture' },
  { id: 'villas', label: 'Villas' },
  { id: 'maisons', label: 'Maisons' },
  { id: 'foncier', label: 'Foncier' },
  { id: 'construction', label: 'Construction' },
  { id: 'travaux-publics', label: 'Travaux publics' },
  { id: 'rehabilitation', label: 'Réhabilitation' },
  { id: 'amenagement', label: 'Aménagement' },
  { id: 'plans', label: 'Plans & études' },
]

export const gallery: GalleryItem[] = [
  { id: 'g01', title: 'Villa à toitures-terrasses', category: 'villas', caption: 'Illustration conceptuelle', image: img('architecture/villa-hero', 'Villa contemporaine à étage avec piscine (rendu 3D)') },
  { id: 'g02', title: 'Porte-à-faux et brise-soleil', category: 'architecture', caption: 'Inspiration architecturale', image: img('architecture/villa-detail', 'Détail d’entrée en pierre sous un étage en porte-à-faux (rendu 3D)') },
  { id: 'g03', title: 'Lumière du soir', category: 'villas', caption: 'Illustration conceptuelle', image: img('architecture/villa-dusk', 'Villa éclairée au crépuscule (rendu 3D)') },
  { id: 'g04', title: 'Ossature béton R+1', category: 'construction', caption: 'Illustration conceptuelle', image: img('services/construction', 'Chantier avec poteaux et dalle en béton (rendu 3D)') },
  { id: 'g05', title: 'Maison à véranda', category: 'maisons', caption: 'Illustration conceptuelle', image: img('properties/maison-familiale-front', 'Maison de plain-pied à véranda (rendu 3D)') },
  { id: 'g06', title: 'Façade en cours de reprise', category: 'rehabilitation', caption: 'Illustration conceptuelle', image: img('services/rehabilitation', 'Maison sous échafaudage pendant une réhabilitation (rendu 3D)') },
  { id: 'g07', title: 'Cour-jardin et bassin', category: 'amenagement', caption: 'Inspiration architecturale', image: img('services/amenagement', 'Cour paysagère avec bassin central (rendu 3D)') },
  { id: 'g08', title: 'Résidence à balcons filants', category: 'architecture', caption: 'Inspiration architecturale', image: img('properties/appartements-front', 'Immeuble résidentiel avec balcons vitrés (rendu 3D)') },
  { id: 'g09', title: 'Villa vue du ciel', category: 'villas', caption: 'Illustration conceptuelle', image: img('architecture/villa-aerial', 'Vue aérienne d’une villa et de son jardin (rendu 3D)') },
  { id: 'g10', title: 'Maison rénovée', category: 'rehabilitation', caption: 'Illustration conceptuelle', image: img('properties/maison-renovee-front', 'Maison blanche rénovée (rendu 3D)') },
  { id: 'g11', title: 'Allées éclairées', category: 'amenagement', caption: 'Inspiration architecturale', image: img('services/amenagement-soir', 'Jardin aménagé avec bornes lumineuses (rendu 3D)') },
  { id: 'g12', title: 'Chantier vu du ciel', category: 'construction', caption: 'Illustration conceptuelle', image: img('services/construction-aerial', 'Vue aérienne d’un chantier (rendu 3D)') },
  { id: 'g13', title: 'Duplex et jardin', category: 'maisons', caption: 'Illustration conceptuelle', image: img('properties/villa-duplex-garden', 'Villa duplex et allée de jardin (rendu 3D)') },
  { id: 'g14', title: 'Bâtiment d’angle', category: 'architecture', caption: 'Inspiration architecturale', image: img('properties/local-angle', 'Bâtiment d’angle à rez-de-chaussée vitré (rendu 3D)') },
  { id: 'g15', title: 'Terrasse sous pergola', category: 'amenagement', caption: 'Illustration conceptuelle', image: img('architecture/villa-terrace', 'Terrasse en bois sous pergola (rendu 3D)') },
  { id: 'g16', title: 'Lotissement tramé', category: 'foncier', caption: 'Illustration conceptuelle', image: img('services/lotissement-aerial', 'Lotissement avec lots bornés et voies en latérite (rendu 3D)') },
  { id: 'g17', title: 'Plan de lotissement', category: 'plans', caption: 'Plan illustratif', image: img('plans/plan-lotissement', 'Plan de lotissement illustratif, lots numérotés') },
  { id: 'g18', title: 'Chantier de voirie', category: 'travaux-publics', caption: 'Illustration conceptuelle', image: img('services/travaux-publics', 'Chantier de voirie avec compacteur (rendu 3D)') },
  { id: 'g19', title: 'Plan de principe d’une villa', category: 'plans', caption: 'Plan illustratif', image: img('plans/plan-villa', 'Plan de principe illustratif d’une villa') },
  { id: 'g20', title: 'Voie en construction', category: 'travaux-publics', caption: 'Illustration conceptuelle', image: img('services/travaux-publics-aerial', 'Vue aérienne d’une voie en construction (rendu 3D)') },
  { id: 'g21', title: 'Voie principale et réseaux', category: 'foncier', caption: 'Illustration conceptuelle', image: img('services/lotissement-voie', 'Voie bordant un lotissement avec poteaux électriques (rendu 3D)') },
  { id: 'g22', title: 'Parcelle bornée', category: 'foncier', caption: 'Illustration conceptuelle', image: img('properties/terrain-residentiel-sol', 'Borne de délimitation sur une parcelle (rendu 3D)') },
  { id: 'g23', title: 'Dossier d’étude', category: 'plans', caption: 'Illustration', image: img('plans/dossier-etude', 'Dossier d’étude et de devis, sans données réelles') },
  { id: 'g16', title: 'Lotissement tramé', category: 'foncier', caption: 'Illustration conceptuelle', image: img('services/lotissement-aerial', 'Lotissement avec lots bornés et voies en latérite (rendu 3D)') },
  { id: 'g17', title: 'Plan de lotissement', category: 'plans', caption: 'Plan illustratif', image: img('plans/plan-lotissement', 'Plan de lotissement illustratif, lots numérotés') },
  { id: 'g18', title: 'Chantier de voirie', category: 'travaux-publics', caption: 'Illustration conceptuelle', image: img('services/travaux-publics', 'Chantier de voirie avec compacteur (rendu 3D)') },
  { id: 'g19', title: 'Plan de principe d’une villa', category: 'plans', caption: 'Plan illustratif', image: img('plans/plan-villa', 'Plan de principe illustratif d’une villa') },
  { id: 'g20', title: 'Voie en construction', category: 'travaux-publics', caption: 'Illustration conceptuelle', image: img('services/travaux-publics-aerial', 'Vue aérienne d’une voie en construction (rendu 3D)') },
  { id: 'g21', title: 'Voie principale et réseaux', category: 'foncier', caption: 'Illustration conceptuelle', image: img('services/lotissement-voie', 'Voie bordant un lotissement avec poteaux électriques (rendu 3D)') },
  { id: 'g22', title: 'Parcelle bornée', category: 'foncier', caption: 'Illustration conceptuelle', image: img('properties/terrain-residentiel-sol', 'Borne de délimitation sur une parcelle (rendu 3D)') },
  { id: 'g23', title: 'Dossier d’étude', category: 'plans', caption: 'Illustration', image: img('plans/dossier-etude', 'Dossier d’étude et de devis, sans données réelles') },
]

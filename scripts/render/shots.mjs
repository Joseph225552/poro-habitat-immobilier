/** Plans de caméra de tous les visuels illustratifs. Dimensions finales (avant suréchantillonnage). */
const W = 1920
const H = 1080

export const shots = [
  // — Villa contemporaine (accueil, bien n°1, expérience 3D)
  { name: 'architecture/villa-hero', scene: 'villa', time: 'golden', position: [12, 1.6, 17.4], target: [-1.5, 3.2, 0], fov: 50, width: W, height: H },
  { name: 'architecture/villa-hero-portrait', scene: 'villa', time: 'golden', position: [10, 1.6, 17.4], target: [-1, 3.6, 0], fov: 62, width: 1080, height: 1920 },
  { name: 'architecture/villa-aerial', scene: 'villa', time: 'day', position: [30, 24, 36], target: [-1, 1, 0], fov: 40, width: W, height: H },
  { name: 'architecture/villa-dusk', scene: 'villa', time: 'dusk', position: [13, 1.5, 16.5], target: [-2, 3, 0], fov: 48, width: W, height: H },
  { name: 'architecture/villa-terrace', scene: 'villa', time: 'golden', position: [11.5, 1.5, 9.5], target: [2, 2.2, 3], fov: 52, width: W, height: H },
  { name: 'architecture/villa-side', scene: 'villa', time: 'morning', position: [-13, 1.7, 17.2], target: [-3, 3, 0], fov: 50, width: W, height: H },
  { name: 'architecture/villa-detail', scene: 'villa', time: 'golden', position: [-4.5, 1.6, 9], target: [-9, 3.5, 2], fov: 45, width: W, height: H },
  // — Variante duplex avec jardin
  { name: 'properties/villa-duplex-aerial', scene: 'villa', options: { variant: 'garden' }, time: 'day', position: [-28, 22, 32], target: [-2, 1, 0], fov: 40, width: W, height: H },
  { name: 'properties/villa-duplex-garden', scene: 'villa', options: { variant: 'garden' }, time: 'golden', position: [-3, 1.5, 16.5], target: [2, 2, 2], fov: 55, width: W, height: H },
  // — Maison familiale
  { name: 'properties/maison-familiale-front', scene: 'house', options: { variant: 'family' }, time: 'golden', position: [7, 1.7, 13], target: [0, 2.2, 0], fov: 55, width: W, height: H },
  { name: 'properties/maison-familiale-aerial', scene: 'house', options: { variant: 'family' }, time: 'day', position: [22, 20, 28], target: [0, 1, 0], fov: 40, width: W, height: H },
  { name: 'properties/maison-familiale-veranda', scene: 'house', options: { variant: 'family' }, time: 'morning', position: [-6, 1.6, 9.5], target: [1, 1.8, 3], fov: 52, width: W, height: H },
  // — Maison rénovée
  { name: 'properties/maison-renovee-front', scene: 'house', options: { variant: 'renovated' }, time: 'morning', position: [-8, 1.7, 13], target: [0, 2.2, 0], fov: 55, width: W, height: H },
  { name: 'properties/maison-renovee-aerial', scene: 'house', options: { variant: 'renovated' }, time: 'day', position: [-24, 19, 26], target: [0, 1, 0], fov: 40, width: W, height: H },
  // — Immeuble
  { name: 'properties/appartements-front', scene: 'apartments', time: 'golden', position: [14, 1.7, 24], target: [0, 5.5, 0], fov: 50, width: W, height: H },
  { name: 'properties/appartements-angle', scene: 'apartments', time: 'morning', position: [-26, 3, 22], target: [-2, 5, 0], fov: 45, width: W, height: H },
  { name: 'properties/appartements-dusk', scene: 'apartments', time: 'dusk', position: [10, 1.7, 26], target: [0, 5.5, 0], fov: 50, width: W, height: H },
  // — Intérieurs
  { name: 'properties/interieur-salon', scene: 'interior', options: { variant: 'living' }, time: 'golden', interior: true, position: [-2.6, 1.4, -3.5], target: [0.2, 0.9, 3], fov: 62, width: W, height: H, sunAzimuthOffset: 180, shadowRadius: 20 },
  { name: 'properties/interieur-sejour', scene: 'interior', options: { variant: 'dining' }, time: 'morning', interior: true, position: [4.3, 1.55, -3.5], target: [-0.5, 1, 1.5], fov: 62, width: W, height: H, sunAzimuthOffset: 180, shadowRadius: 20 },
  { name: 'properties/interieur-bureaux', scene: 'interior', options: { variant: 'office' }, time: 'day', interior: true, position: [-4.2, 1.6, -3.4], target: [1, 1, 3], fov: 62, width: W, height: H, sunAzimuthOffset: 180, shadowRadius: 20 },
  // — Commerces
  { name: 'properties/magasins-rue', scene: 'shops', time: 'golden', position: [12, 1.7, 14], target: [-2, 2.8, 0], fov: 50, width: W, height: H },
  { name: 'properties/magasins-facade', scene: 'shops', time: 'day', position: [-4, 1.7, 13], target: [-4, 3, 0], fov: 50, width: W, height: H },
  { name: 'properties/local-angle', scene: 'corner', time: 'golden', position: [18, 1.7, 18], target: [-2, 4, -2], fov: 50, width: W, height: H },
  { name: 'properties/local-angle-dusk', scene: 'corner', time: 'dusk', position: [20, 2, 14], target: [-2, 4, -2], fov: 48, width: W, height: H },
  // — Terrains
  { name: 'properties/terrain-residentiel-aerial', scene: 'land', options: { variant: 'residential' }, ground: 'laterite', time: 'golden', position: [20, 18, 30], target: [0, 0, 0], fov: 45, width: W, height: H },
  { name: 'properties/terrain-residentiel-sol', scene: 'land', options: { variant: 'residential' }, ground: 'laterite', time: 'morning', position: [-14, 1.7, 18], target: [2, 1, -2], fov: 55, width: W, height: H },
  { name: 'properties/terrain-viabilise-aerial', scene: 'land', options: { variant: 'serviced' }, ground: 'laterite', time: 'morning', position: [-30, 26, 38], target: [0, 0, 0], fov: 45, width: W, height: H },
  { name: 'properties/terrain-viabilise-voie', scene: 'land', options: { variant: 'serviced' }, ground: 'laterite', time: 'golden', position: [24, 1.7, 22], target: [0, 1.5, 10], fov: 55, width: W, height: H },
  // — Services et réalisations
  { name: 'services/construction', scene: 'construction', ground: 'laterite', time: 'golden', position: [20, 5, 22], target: [0, 3, 0], fov: 45, width: W, height: H },
  { name: 'services/construction-aerial', scene: 'construction', ground: 'laterite', time: 'morning', position: [-26, 22, 26], target: [0, 2, 0], fov: 42, width: W, height: H },
  { name: 'services/rehabilitation', scene: 'house', options: { variant: 'works' }, time: 'morning', position: [8, 1.7, 13], target: [-1, 2.2, 2], fov: 55, width: W, height: H },
  { name: 'services/amenagement', scene: 'courtyard', time: 'golden', position: [1.5, 8, 17.5], target: [0, 0, -3], fov: 50, width: W, height: H },
  { name: 'services/amenagement-soir', scene: 'courtyard', time: 'dusk', position: [-1, 1.7, 13.5], target: [0, 1.2, -6], fov: 55, width: W, height: H },
  { name: 'services/quartier', scene: 'neighborhood', time: 'golden', position: [70, 55, 90], target: [0, 0, 10], fov: 40, width: W, height: H, shadowRadius: 110 },
  // — Foncier et travaux publics (ajout)
  { name: 'services/lotissement-aerial', scene: 'subdivision', ground: 'laterite', time: 'golden', position: [70, 48, 78], target: [0, 0, 4], fov: 42, width: W, height: H, shadowRadius: 80 },
  { name: 'services/lotissement-voie', scene: 'subdivision', ground: 'laterite', time: 'morning', position: [-56, 2.2, 67], target: [-10, 1, 10], fov: 52, width: W, height: H, shadowRadius: 70 },
  { name: 'services/travaux-publics', scene: 'roadworks', ground: 'laterite', time: 'golden', position: [22, 3, 12], target: [-2, 0.6, -1], fov: 50, width: W, height: H },
  { name: 'services/travaux-publics-aerial', scene: 'roadworks', ground: 'laterite', time: 'morning', position: [-30, 24, 30], target: [2, 0, 0], fov: 42, width: W, height: H, shadowRadius: 50 },
]

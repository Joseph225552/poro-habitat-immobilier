import type * as THREE from 'three'
import type { Materials } from '../materials'
import { buildVilla } from './villa'
import { buildHouse } from './house'
import { buildApartments } from './apartments'
import { buildShops, buildCornerOffice } from './commercial'
import { buildLand } from './land'
import { buildConstruction } from './construction'
import { buildInterior, buildCourtyard, buildNeighborhood } from './interior'
import { buildRoadworks, buildSubdivision } from './land-projects'

type Builder = (m: Materials, opts: Record<string, unknown>) => THREE.Group

/** Registre des scènes utilisées par le script de rendu des visuels. */
const builders = {
  villa: (m, o) => buildVilla(m, o),
  house: (m, o) => buildHouse(m, o),
  apartments: (m, o) => buildApartments(m, o),
  shops: (m, o) => buildShops(m, o),
  corner: (m, o) => buildCornerOffice(m, o),
  land: (m, o) => buildLand(m, o),
  construction: (m) => buildConstruction(m),
  interior: (m, o) => buildInterior(m, o),
  courtyard: (m, o) => buildCourtyard(m, o),
  neighborhood: (m) => buildNeighborhood(m),
  subdivision: (m) => buildSubdivision(m),
  roadworks: (m) => buildRoadworks(m),
} satisfies Record<string, Builder>

export type SceneId = keyof typeof builders

export function buildSceneById(id: SceneId, m: Materials, opts: Record<string, unknown> = {}) {
  return builders[id](m, opts)
}

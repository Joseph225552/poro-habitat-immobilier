import { renderToStaticMarkup } from 'react-dom/server'
import { PlanVilla } from '../../src/components/illustrations/PlanVilla'
import { PlanLotissement } from '../../src/components/illustrations/PlanLotissement'
import { DevisSheet } from '../../src/components/illustrations/DevisSheet'

export const plans = {
  'plan-villa': renderToStaticMarkup(<PlanVilla />),
  'plan-lotissement': renderToStaticMarkup(<PlanLotissement />),
  'dossier-etude': renderToStaticMarkup(<DevisSheet />),
}

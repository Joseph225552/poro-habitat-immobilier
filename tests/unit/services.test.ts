import { test } from 'node:test'
import assert from 'node:assert/strict'
import { services } from '../../src/data/services.ts'
import { business, activitiesNotice } from '../../src/config/business.ts'

test('cinq univers dans l’ordre attendu', () => {
  assert.deepEqual(services.map((s) => s.slug), ['immobilier', 'foncier', 'gestion', 'construction', 'etudes-projets'])
  for (const s of services) {
    assert.ok(s.activities.length >= 4, s.slug)
    assert.ok(s.image.alt.length > 10)
  }
})

test('les travaux publics sont présentés sous réserve', () => {
  const construction = services.find((s) => s.slug === 'construction')
  assert.match(construction?.extension?.caveat ?? '', /confirmer/)
})

test('horaires et coordonnées non confirmés signalés', () => {
  assert.equal(business.openingHours.confirmed, false)
  assert.match(business.openingHours.caveat, /confirmer/)
  assert.equal(business.contactVerified, false)
  assert.equal(business.socials.length, 0)
  assert.match(business.mapsUrl, /C9PC%2B293/)
  assert.match(activitiesNotice, /confirmer/)
})

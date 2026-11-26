import { test } from 'node:test'
import assert from 'node:assert/strict'
import { isValidPhone, validateContact } from '../../src/lib/contact-form.ts'

test('numéros valides', () => {
  for (const n of ['07 07 70 90 33', '+225 07 07 70 90 33', '0707709033', '+33 6 12 34 56 78']) assert.ok(isValidPhone(n), n)
})

test('numéros invalides', () => {
  for (const n of ['123', 'abc', '07-07']) assert.equal(isValidPhone(n), false, n)
})

test('formulaire vide : toutes les erreurs obligatoires', () => {
  const e = validateContact({ name: '', phone: '', type: '', property: '', message: '' })
  assert.deepEqual(Object.keys(e).sort(), ['message', 'name', 'phone', 'type'])
})

test('formulaire complet : aucune erreur', () => {
  const e = validateContact({ name: 'Awa', phone: '07 07 00 00 00', type: 'visite', property: '', message: 'Je souhaite visiter ce bien.' })
  assert.deepEqual(e, {})
})

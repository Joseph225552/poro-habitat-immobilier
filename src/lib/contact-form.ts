/** Validation du formulaire de contact (pure, testée unitairement). Aucune donnée n'est stockée. */
export type RequestType = 'renseignement' | 'visite' | 'estimation' | 'gestion' | 'projet' | 'autre'

export const requestTypes: { value: RequestType; label: string }[] = [
  { value: 'renseignement', label: 'Demande de renseignements' },
  { value: 'visite', label: 'Demande de visite' },
  { value: 'estimation', label: 'Estimation / évaluation d’un bien' },
  { value: 'gestion', label: 'Gestion d’un bien' },
  { value: 'projet', label: 'Projet foncier, de construction ou d’étude (plans, devis)' },
  { value: 'autre', label: 'Autre demande' },
]

export type ContactValues = {
  name: string
  phone: string
  type: RequestType | ''
  property: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>

/** Numéro ivoirien (10 chiffres, avec ou sans +225) ou international (8 à 15 chiffres). */
export function isValidPhone(value: string): boolean {
  const compact = value.replace(/[\s.\-()]/g, '')
  if (/^(\+225|00225)?\d{10}$/.test(compact)) return true
  return /^\+?\d{8,15}$/.test(compact)
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  if (values.name.trim().length < 2) errors.name = 'Indiquez votre nom (2 caractères minimum).'
  if (!values.phone.trim()) errors.phone = 'Indiquez un numéro de téléphone pour être rappelé.'
  else if (!isValidPhone(values.phone)) errors.phone = 'Ce numéro ne semble pas valide. Exemple : 07 07 00 00 00.'
  if (!values.type) errors.type = 'Choisissez le type de votre demande.'
  if (values.message.trim().length < 10) errors.message = 'Décrivez votre demande en quelques mots (10 caractères minimum).'
  else if (values.message.length > 1500) errors.message = 'Votre message est trop long (1 500 caractères maximum).'
  return errors
}

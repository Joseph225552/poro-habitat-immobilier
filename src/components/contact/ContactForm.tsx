'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'next/navigation'
import { AnimatePresence, m } from 'motion/react'
import { CircleAlert, CircleCheck, Info, RotateCcw } from 'lucide-react'
import { properties } from '@/data/properties'
import { services } from '@/data/services'
import { formDemoNotice } from '@/config/business'
import { requestTypes, validateContact, type ContactErrors, type ContactValues, type RequestType } from '@/lib/contact-form'
import { messages } from '@/lib/contact'
import { buttonClass } from '@/components/ui/Button'
import { ContactLink } from './ContactLink'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

function FieldError({ name, message }: { name: keyof ContactValues; message?: string }) {
  if (!message) return null
  return (
    <p id={`contact-${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-brand">
      <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  )
}

const empty: ContactValues = { name: '', phone: '', type: '', property: '', message: '' }

function initialFromQuery(params: URLSearchParams): ContactValues {
  const type = params.get('demande')
  const slug = params.get('bien')
  const service = services.find((s) => s.slug === params.get('service'))
  const property = properties.find((p) => p.slug === slug)
  const values: ContactValues = { ...empty }
  if (requestTypes.some((t) => t.value === type)) values.type = type as RequestType
  if (property) {
    values.property = property.slug
    values.message = values.type === 'visite' ? messages.visit(property) : messages.property(property)
  } else if (service) {
    values.type ||= 'renseignement'
    values.message = messages.service(service.title)
  }
  return values
}

/**
 * Formulaire de DÉMONSTRATION : validation complète côté navigateur, puis confirmation.
 * Aucune donnée n'est envoyée ni enregistrée (ni serveur, ni stockage local).
 */
export function ContactForm() {
  const searchParams = useSearchParams()
  const [values, setValues] = useState<ContactValues>(empty)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [submitted, setSubmitted] = useState<ContactValues | null>(null)
  const summary = useRef<HTMLDivElement>(null)
  const success = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Préremplissage depuis l'URL (bien, type de demande, service) — synchronisation avec un système externe.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValues(initialFromQuery(new URLSearchParams(searchParams.toString())))
  }, [searchParams])

  const set = (key: keyof ContactValues, value: string) => {
    setValues((v) => ({ ...v, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    if (Object.keys(found).length) {
      requestAnimationFrame(() => summary.current?.focus())
      return
    }
    setSubmitted(values)
    requestAnimationFrame(() => success.current?.focus())
  }

  const reset = () => {
    setSubmitted(null)
    setValues(empty)
    setErrors({})
  }

  const errorList = Object.entries(errors).filter(([, v]) => v) as [keyof ContactValues, string][]
  const field = (key: keyof ContactValues) => ({
    id: `contact-${key}`,
    name: key,
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `contact-${key}-error` : undefined,
  })
  const selectedProperty = properties.find((p) => p.slug === submitted?.property)

  return (
    <div className="rounded-3xl bg-white p-6 shadow-[var(--shadow-lift)] sm:p-10">
      <p className="flex items-start gap-3 rounded-2xl bg-paper px-4 py-3 text-sm font-medium text-anthracite">
        <Info className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
        {formDemoNotice}
      </p>

      <AnimatePresence mode="wait" initial={false}>
        {submitted ? (
          <m.div
            key="ok"
            ref={success}
            tabIndex={-1}
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-8 flex flex-col items-start gap-5 outline-none"
          >
            <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand/10 text-brand">
              <CircleCheck className="size-7" aria-hidden="true" />
            </span>
            <h3 className="text-2xl font-semibold">Merci, {submitted.name.trim().split(' ')[0]} !</h3>
            <p className="leading-relaxed text-muted">
              Votre demande a bien été validée <strong>dans la démonstration</strong>. Dans la version officielle, elle serait
              transmise à l’agence. Ici, <strong>rien n’a été envoyé ni enregistré</strong>.
            </p>
            <dl className="w-full rounded-2xl border border-line p-5 text-sm">
              <div className="flex justify-between gap-4 py-1"><dt className="text-muted">Demande</dt><dd className="text-right font-medium">{requestTypes.find((t) => t.value === submitted.type)?.label}</dd></div>
              {selectedProperty ? (
                <div className="flex justify-between gap-4 py-1"><dt className="text-muted">Bien concerné</dt><dd className="text-right font-medium">{selectedProperty.title}</dd></div>
              ) : null}
            </dl>
            <p className="text-sm text-muted">Vous pouvez aussi transmettre ce message vous-même sur WhatsApp :</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ContactLink kind="whatsapp" message={submitted.message} className={buttonClass('primary')}>
                <WhatsAppIcon className="size-4" />
                <span>Ouvrir WhatsApp</span>
              </ContactLink>
              <button type="button" onClick={reset} className={buttonClass('outline')}>
                <RotateCcw className="size-4" aria-hidden="true" />
                <span>Nouvelle demande</span>
              </button>
            </div>
          </m.div>
        ) : (
          <m.form key="form" noValidate onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-8 flex flex-col gap-6">
            {errorList.length ? (
              <div ref={summary} tabIndex={-1} role="alert" className="rounded-2xl border border-brand/30 bg-brand/5 p-4 text-sm outline-none">
                <p className="font-semibold text-brand-dark">Merci de corriger {errorList.length > 1 ? `les ${errorList.length} champs suivants` : 'le champ suivant'} :</p>
                <ul className="mt-2 list-disc pl-5 text-anthracite">
                  {errorList.map(([key, msg]) => (
                    <li key={key}><a href={`#contact-${key}`} className="underline">{msg}</a></li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="label">Nom <span className="text-brand" aria-hidden="true">*</span></label>
                <input {...field('name')} className="field" autoComplete="name" required value={values.name} onChange={(e) => set('name', e.target.value)} />
                <FieldError name="name" message={errors.name} />
              </div>
              <div>
                <label htmlFor="contact-phone" className="label">Téléphone <span className="text-brand" aria-hidden="true">*</span></label>
                <input {...field('phone')} type="tel" inputMode="tel" className="field" autoComplete="tel" placeholder="07 07 00 00 00" required value={values.phone} onChange={(e) => set('phone', e.target.value)} />
                <FieldError name="phone" message={errors.phone} />
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-type" className="label">Type de demande <span className="text-brand" aria-hidden="true">*</span></label>
                <select {...field('type')} className="field" required value={values.type} onChange={(e) => set('type', e.target.value)}>
                  <option value="">Choisir…</option>
                  {requestTypes.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
                <FieldError name="type" message={errors.type} />
              </div>
              <div>
                <label htmlFor="contact-property" className="label">Bien concerné <span className="font-normal text-muted">(facultatif)</span></label>
                <select {...field('property')} className="field" value={values.property} onChange={(e) => set('property', e.target.value)}>
                  <option value="">Aucun bien en particulier</option>
                  {properties.map((p) => (
                    <option key={p.slug} value={p.slug}>{p.title} (exemple)</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="contact-message" className="label">Message <span className="text-brand" aria-hidden="true">*</span></label>
              <textarea {...field('message')} rows={6} className="field resize-y" required value={values.message} onChange={(e) => set('message', e.target.value)} />
              <FieldError name="message" message={errors.message} />
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted"><span className="text-brand">*</span> Champs obligatoires. Aucune donnée n’est transmise ni conservée.</p>
              <button type="submit" className={buttonClass('primary', 'lg')}>Envoyer la demande</button>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  )
}

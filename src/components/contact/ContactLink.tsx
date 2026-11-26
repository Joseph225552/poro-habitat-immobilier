'use client'

import { useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { business } from '@/config/business'
import { telUrl, whatsappUrl } from '@/lib/contact'

type Props = {
  kind: 'whatsapp' | 'phone'
  message?: string
  className?: string
  children: ReactNode
  'aria-label'?: string
}

/**
 * Lien d'appel ou WhatsApp. Si les liens réels sont désactivés dans `business.ts`
 * (numéro non confirmé), une fenêtre explicative s'ouvre à la place : aucun bouton n'est trompeur.
 */
export function ContactLink({ kind, message, className, children, ...aria }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const href = kind === 'whatsapp' ? whatsappUrl(message) : telUrl()

  if (business.liveContactLinks) {
    return (
      <a
        href={href}
        className={className}
        aria-label={aria['aria-label']}
        {...(kind === 'whatsapp' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    )
  }

  return (
    <>
      <button type="button" className={className} aria-label={aria['aria-label']} onClick={() => dialog.current?.showModal()}>
        {children}
      </button>
      <dialog
        ref={dialog}
        className="m-auto w-[min(92vw,28rem)] rounded-2xl p-0 text-ink shadow-[var(--shadow-lift)] backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <div className="flex flex-col gap-4 p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-xl font-semibold">Contact désactivé dans la démonstration</h2>
            <button type="button" onClick={() => dialog.current?.close()} className="rounded-full p-1 hover:bg-paper" aria-label="Fermer">
              <X className="size-5" />
            </button>
          </div>
          <p className="text-sm leading-relaxed text-muted">
            Le numéro de l’agence n’a pas encore été confirmé. Dans la version officielle, ce bouton ouvrira{' '}
            {kind === 'whatsapp' ? 'WhatsApp avec un message prérempli (jamais envoyé automatiquement)' : 'l’application Téléphone'}.
          </p>
          {message ? <p className="rounded-xl bg-paper p-4 text-sm italic">« {message} »</p> : null}
        </div>
      </dialog>
    </>
  )
}

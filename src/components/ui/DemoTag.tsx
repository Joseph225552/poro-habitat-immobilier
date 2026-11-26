import { Info } from 'lucide-react'
import { demoPropertyNotice } from '@/config/business'

/** Mention obligatoire sur chaque bien fictif. */
export function DemoTag({ className = '', label = demoPropertyNotice }: { className?: string; label?: string }) {
  return (
    <span className={`demo-tag ${className}`}>
      <Info className="size-3 shrink-0" aria-hidden="true" />
      {label}
    </span>
  )
}

import type { ReactNode } from 'react'
import { Reveal } from '@/components/animations/Reveal'

type Props = {
  kicker: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  as?: 'h1' | 'h2'
  className?: string
}

export function SectionHeading({ kicker, title, intro, align = 'left', tone = 'light', as: Tag = 'h2', className = '' }: Props) {
  const center = align === 'center' ? 'mx-auto text-center items-center' : ''
  const dark = tone === 'dark'
  return (
    <Reveal className={`flex max-w-3xl flex-col gap-4 ${center} ${className}`}>
      <p className={`kicker flex items-center gap-3 ${dark ? 'text-white/70' : 'text-brand'}`}>
        <span aria-hidden="true" className="h-px w-8 bg-current" />
        {kicker}
      </p>
      <Tag className={`text-[2rem] leading-[1.08] font-semibold sm:text-5xl ${dark ? 'text-white' : 'text-ink'}`}>{title}</Tag>
      {intro ? <p className={`max-w-2xl text-base leading-relaxed sm:text-lg ${dark ? 'text-white/75' : 'text-muted'}`}>{intro}</p> : null}
    </Reveal>
  )
}

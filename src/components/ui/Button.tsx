import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

type Variant = 'primary' | 'dark' | 'outline' | 'light' | 'ghost-light'
type Size = 'md' | 'lg'

const base =
  'group/btn relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full font-semibold tracking-[0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-premium)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-white shadow-[0_10px_30px_-12px_rgb(168_23_32/0.7)] hover:bg-brand-dark',
  dark: 'bg-ink text-white hover:bg-anthracite',
  outline: 'border border-ink/15 bg-white text-ink hover:border-ink/40',
  light: 'bg-white text-ink hover:bg-paper',
  'ghost-light': 'border border-white/40 bg-white/5 text-white backdrop-blur-sm hover:bg-white/15',
}

const sizes: Record<Size, string> = {
  md: 'px-5 text-sm',
  lg: 'px-7 text-[0.95rem]',
}

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', extra = '') {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`
}

type LinkProps = Omit<ComponentProps<typeof Link>, 'className'> & {
  variant?: Variant
  size?: Size
  className?: string
  icon?: ReactNode
}

export function ButtonLink({ variant = 'primary', size = 'md', className = '', icon, children, ...rest }: LinkProps) {
  return (
    <Link className={buttonClass(variant, size, className)} {...rest}>
      <span>{children}</span>
      {icon ? <span className="transition-transform duration-300 group-hover/btn:translate-x-0.5">{icon}</span> : null}
    </Link>
  )
}

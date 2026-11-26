'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

export function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname()
  const active = isActive(pathname, href)
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`group relative py-2 text-[0.9rem] font-medium transition-colors duration-200 ${active ? 'text-ink' : 'text-anthracite/80 hover:text-ink'}`}
    >
      {label}
      <span
        aria-hidden="true"
        className={`absolute -bottom-0.5 left-0 h-[2px] w-full origin-left bg-brand transition-transform duration-500 ease-[var(--ease-premium)] ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
      />
    </Link>
  )
}

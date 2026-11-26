import { demoNotice } from '@/config/business'

export function DemoBar() {
  return (
    <div className="bg-ink text-white">
      <p className="container-site flex min-h-8 items-center justify-center gap-2 py-1.5 text-center text-[0.7rem] leading-snug tracking-wide text-white/85 sm:text-xs">
        <span aria-hidden="true" className="inline-block size-1.5 shrink-0 rounded-full bg-brand" />
        {demoNotice}
      </p>
    </div>
  )
}

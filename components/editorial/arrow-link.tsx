import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type ArrowLinkProps = {
  href: string
  label: string
  external?: boolean
  disabledTitle?: string
  className?: string
}

export function ArrowLink({ href, label, external, className, disabledTitle }: ArrowLinkProps) {
  const newTab = external ?? /^https?:\/\//.test(href)
  const style = cn(
    'arrow-link relative inline-flex items-center gap-[0.16em] pb-[0.17em] font-serif italic leading-none',
    className,
  )
  const content = (
    <>
      {label}
      <ArrowUpRight aria-hidden="true" className="arrow size-[1.03em]" strokeWidth={1.65} />
      <span aria-hidden="true" className="rule-a" />
      <span aria-hidden="true" className="rule-b" />
    </>
  )

  // Keep the intended layout in draft mode without navigating to a fake URL.
  if (!href || href === '#') {
    return (
      <span className={style} role="link" aria-disabled="true" title={disabledTitle ?? label + ' — coming soon'}>
        {content}
      </span>
    )
  }
  return (
    <a href={href} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={style}>
      {content}
      {newTab && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}

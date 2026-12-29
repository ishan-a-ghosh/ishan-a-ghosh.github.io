'use client'

export function BackToTop() {
  const scrollUp = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const target = document.querySelector<HTMLElement>('nav a[aria-current]') ?? document.querySelector('nav a')
    if (target instanceof HTMLElement) target.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={scrollUp}
      className="group inline-flex min-h-11 items-center gap-2 self-start font-serif text-[19px] italic sm:self-auto md:text-[21px]"
    >
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5"
      >
        {'↑'}
      </span>
      <span>Top</span>
    </button>
  )
}

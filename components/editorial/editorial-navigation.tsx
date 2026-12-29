'use client'

import { AnimatePresence, motion } from 'motion/react'
import type { CSSProperties } from 'react'
import { navItems } from '@/lib/data/site'
import { EASE_PRIMARY, EASE_SECONDARY } from '@/lib/motion'
import { TransitionLink, usePageTransition } from './page-transition'

const INK = 'var(--ink)'
const IVORY = 'var(--ivory)'
const visibleItems = navItems.filter((item) => !item.hidden)

// Desktop: tones for the folio (left), links (right) and each side of the rule, split at the field boundary.
// Mobile: a single tone matching the colour at the top of the page.
const themes: Record<
  string,
  { split: string; folio: string; link: string; ruleL: string; ruleR: string; mobile: string }
> = {
  '/': { split: 'var(--cover-split)', folio: INK, link: IVORY, ruleL: INK, ruleR: IVORY, mobile: INK },
  '/projects': { split: '100vw', folio: IVORY, link: IVORY, ruleL: IVORY, ruleR: IVORY, mobile: IVORY },
  '/music': { split: '42vw', folio: IVORY, link: INK, ruleL: IVORY, ruleR: INK, mobile: IVORY },
  '/miscellany': { split: '30vw', folio: INK, link: IVORY, ruleL: INK, ruleR: IVORY, mobile: IVORY },
}

export function EditorialNavigation() {
  const { displayPath } = usePageTransition()
  const theme = themes[displayPath] ?? themes['/']
  const active = navItems.find((item) => item.href === displayPath) ?? navItems[0]

  const vars = {
    '--d-split': theme.split,
    '--d-folio': theme.folio,
    '--d-link': theme.link,
    '--d-rule-l': theme.ruleL,
    '--d-rule-r': theme.ruleR,
    '--m-tone': theme.mobile,
  } as CSSProperties

  return (
    <header
      data-path={displayPath}
      className="editorial-nav absolute inset-x-0 top-0 z-30 h-(--nav-h) px-[3vw]"
      style={vars}
    >
      <div className="flex h-full flex-col items-start justify-end md:flex-row md:items-end md:justify-between md:pb-[0.65vw]">
        <motion.p
          data-reveal=""
          data-tone
          className="pb-1 md:pb-1.5 font-serif text-[19px] italic leading-none md:text-[clamp(19px,1.75vw,31px)]"
          style={{ color: 'var(--folio)' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, ease: EASE_SECONDARY, delay: 0.2 }}
        >
          <span className="sr-only">Page </span>
          No.&nbsp;
          <span className="relative inline-flex overflow-hidden align-top">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={active.folio}
                className="inline-block"
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.48, ease: EASE_PRIMARY }}
              >
                {active.folio}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.p>

        <nav aria-label="Primary" className="w-full md:w-auto">
          <ul className="flex w-full justify-between md:gap-x-[clamp(28px,4vw,72px)]">
            {visibleItems.map((item, i) => {
              const isActive = item.href === active.href
              return (
                <motion.li
                  data-reveal=""
                  key={item.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.56, ease: EASE_SECONDARY, delay: 0.25 + i * 0.05 }}
                >
                  <TransitionLink
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    data-tone
                    className="nav-link relative inline-block py-1.5 font-serif text-[clamp(16px,4.6vw,21px)] leading-none sm:text-[17px] md:text-[clamp(18px,1.61vw,31px)]"
                    style={{ color: 'var(--link)' }}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-rule"
                        className="absolute inset-x-0 bottom-0 h-px bg-current"
                        transition={{ duration: 0.48, ease: EASE_PRIMARY }}
                      />
                    )}
                  </TransitionLink>
                </motion.li>
              )
            })}
          </ul>
        </nav>
      </div>

      <motion.div
        data-reveal=""
        aria-hidden="true"
        className="absolute inset-x-[3vw] bottom-0 h-px origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.58, ease: EASE_PRIMARY, delay: 0.12 }}
      >
        <span
          data-tone
          className="absolute inset-y-0 left-0"
          style={{ width: 'clamp(0px, var(--split) - 3vw, 100%)', backgroundColor: 'var(--rule-l)' }}
        />
        <span
          data-tone
          className="absolute inset-y-0 right-0"
          style={{ left: 'clamp(0px, var(--split) - 3vw, 100%)', backgroundColor: 'var(--rule-r)' }}
        />
      </motion.div>
    </header>
  )
}

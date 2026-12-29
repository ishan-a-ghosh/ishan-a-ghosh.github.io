'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { MotionConfig, animate, useReducedMotion } from 'motion/react'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
} from 'react'
import { readFieldInsets } from '@/lib/fields'
import { EASE_PRIMARY, EASE_SECONDARY } from '@/lib/motion'

const TransitionContext = createContext<{
  navigate: (href: string) => void
  displayPath: string
  destination: string
}>({
  navigate: () => {},
  displayPath: '/',
  destination: '',
})

export const usePageTransition = () => useContext(TransitionContext)

// Capture this once, before the provider clears the destination on reveal.
export function useArrival() {
  const { destination, displayPath } = usePageTransition()
  const [via] = useState(destination === displayPath)
  return { via, delay: via ? 0.28 : 0 }
}

export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  // GitHub Pages serves each route from a directory. Match the same navigation
  // and transition keys for both the directory URL and the Next.js server URL.
  const pathname = usePathname().replace(/\/$/, '') || '/'
  const reduce = useReducedMotion()
  const scope = useRef<HTMLDivElement>(null)
  const [destination, setDestination] = useState('')
  const pending = useRef<AbortController | null>(null)

  const reset = useCallback(() => {
    pending.current?.abort()
    pending.current = null
    if (scope.current) scope.current.style.visibility = 'hidden'
    setDestination('')
  }, [])

  useEffect(() => {
    window.addEventListener('popstate', reset)
    return () => {
      window.removeEventListener('popstate', reset)
      pending.current?.abort()
    }
  }, [reset])

  const navigate = useCallback(
    async (href: string) => {
      const overlay = scope.current
      if (href === pathname && !pending.current) {
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
        return
      }
      // A second selection takes priority even while the previous route loads.
      if (!overlay || reduce || pending.current) {
        reset()
        router.push(href)
        return
      }

      const controller = new AbortController()
      pending.current = controller
      const fields = readFieldInsets()
      Array.from(overlay.children).forEach((field, i) => {
        if (field instanceof HTMLElement) field.style.clipPath = fields[i]
      })
      overlay.style.visibility = 'visible'
      const cover = animate(overlay, { opacity: [0, 1] }, { duration: 0.12, ease: EASE_SECONDARY })
      controller.signal.addEventListener('abort', () => cover.stop())
      await cover
      if (controller.signal.aborted) return
      window.scrollTo(0, 0)
      setDestination(href)
      router.push(href)
      const timeout = window.setTimeout(reset, 3500)
      controller.signal.addEventListener('abort', () => window.clearTimeout(timeout))
    },
    [pathname, reduce, reset, router],
  )

  // Wait for the incoming page to commit before measuring its colour fields.
  useLayoutEffect(() => {
    const overlay = scope.current
    if (!overlay || !pending.current || destination !== pathname) return
    const { signal } = pending.current
    const fields = readFieldInsets()
    const changes = Array.from(overlay.children).map((field, i) =>
      animate(field, { clipPath: fields[i] }, { duration: 0.42, ease: EASE_PRIMARY }),
    )
    const lift = animate(overlay, { opacity: 0 }, { delay: 0.4, duration: 0.15, ease: EASE_SECONDARY })
    signal.addEventListener('abort', () => {
      for (const change of changes) change.stop()
      lift.stop()
    })
    lift.then(() => {
      if (!signal.aborted) reset()
    })
  }, [destination, pathname, reset])

  return (
    <MotionConfig reducedMotion="user">
      <TransitionContext.Provider value={{ navigate, displayPath: pathname, destination }}>
        {children}
        <div
          ref={scope}
          aria-hidden="true"
          className="pointer-events-none invisible fixed inset-0 z-20 bg-ivory opacity-0"
        >
          <div className="absolute inset-0 bg-forest" />
          <div className="absolute inset-0 bg-forest" />
        </div>
      </TransitionContext.Provider>
    </MotionConfig>
  )
}

export function TransitionLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const { navigate } = usePageTransition()
  return (
    <Link
      {...props}
      href={href}
      onNavigate={(event) => {
        event.preventDefault()
        navigate(href)
      }}
    />
  )
}

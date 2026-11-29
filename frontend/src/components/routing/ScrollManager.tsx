import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const scrollPositions = new Map<string, { x: number; y: number }>()

function scrollInstant(x: number, y: number) {
  window.scrollTo({
    left: x,
    top: y,
    behavior: 'instant' as ScrollBehavior,
  })
}

export function ScrollManager() {
  const location = useLocation()
  const navigationType = useNavigationType()

  const activeKeyRef = useRef<string>(location.key)
  const lastHandledKeyRef = useRef<string | null>(null)
  const lastPathnameRef = useRef<string>(location.pathname)

  // Manage browser scroll restoration manually so POP back/forward restores accurately
  useEffect(() => {
    if (!('scrollRestoration' in window.history)) return
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => {
      window.history.scrollRestoration = previous
    }
  }, [])

  // Track current scroll position against the active history entry key
  useEffect(() => {
    activeKeyRef.current = location.key
    const handleScroll = () => {
      scrollPositions.set(activeKeyRef.current, {
        x: window.scrollX,
        y: window.scrollY,
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [location.key])

  useLayoutEffect(() => {
    // Initial mount
    if (lastHandledKeyRef.current === null) {
      lastHandledKeyRef.current = location.key
      lastPathnameRef.current = location.pathname
      scrollPositions.set(location.key, { x: window.scrollX, y: window.scrollY })
      return
    }

    if (lastHandledKeyRef.current === location.key) {
      return
    }

    const pathnameChanged = lastPathnameRef.current !== location.pathname
    lastHandledKeyRef.current = location.key
    lastPathnameRef.current = location.pathname

    // Preserve user's saved scroll position on browser Back / Forward (POP)
    if (navigationType === 'POP') {
      const saved = scrollPositions.get(location.key)
      if (!saved) return

      scrollInstant(saved.x, saved.y)
      if (saved.y === 0 && saved.x === 0) return

      let cancelled = false
      let observer: ResizeObserver | null = null
      const cancelRestore = () => {
        cancelled = true
        observer?.disconnect()
      }

      observer = new ResizeObserver(() => {
        if (cancelled) return
        scrollInstant(saved.x, saved.y)
        if (Math.abs(window.scrollY - saved.y) <= 2) {
          cancelRestore()
        }
      })

      observer.observe(document.body)
      window.addEventListener('wheel', cancelRestore, { passive: true, once: true })
      window.addEventListener('touchstart', cancelRestore, { passive: true, once: true })
      const timeoutId = window.setTimeout(cancelRestore, 550)

      return () => {
        cancelled = true
        observer?.disconnect()
        window.removeEventListener('wheel', cancelRestore)
        window.removeEventListener('touchstart', cancelRestore)
        window.clearTimeout(timeoutId)
      }
    }

    // Do not jump to top when in-page filter controls update query params via REPLACE
    if (!pathnameChanged && navigationType === 'REPLACE') {
      return
    }

    // If navigating to an explicit hash target on the page, allow anchor scrolling
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }

    scrollInstant(0, 0)
    scrollPositions.set(location.key, { x: 0, y: 0 })
  }, [location.key, location.pathname, location.hash, navigationType])

  return null
}

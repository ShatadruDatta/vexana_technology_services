import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/** How long to keep checking that the target is in place, in milliseconds. */
const SETTLE_TIME = 3000
const CHECK_EVERY = 100
/** Any of these means the visitor has taken over, so automatic scrolling stops. */
const USER_INPUT = ['wheel', 'touchmove', 'pointerdown', 'keydown'] as const

/**
 * Scrolls to the top of the page, or to the #hash target, on every navigation.
 * - Runs on each link click (`key`), even when the address is unchanged, so clicking
 *   "Contact Us" again after scrolling away still works.
 * - Route changes jump instantly; links within the same page scroll smoothly.
 * - Waits for targets inside lazily loaded pages, and corrects the position if the
 *   page shifts while fonts or images are still loading.
 */
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation()
  const previousPath = useRef<string | null>(null)

  useEffect(() => {
    const samePage = previousPath.current === pathname
    const firstLoad = previousPath.current === null
    previousPath.current = pathname
    // 'auto' follows the CSS: smooth, or instant when the visitor prefers reduced motion.
    const behavior: ScrollBehavior = samePage || firstLoad ? 'auto' : 'instant'

    if (!hash) { window.scrollTo({ top: 0, behavior: samePage ? 'auto' : 'instant' }); return }
    if (!samePage && !firstLoad) window.scrollTo({ top: 0, behavior: 'instant' })

    const id = decodeURIComponent(hash.slice(1))
    const deadline = Date.now() + SETTLE_TIME
    let started = false
    let lastY = -1

    const check = () => {
      const target = document.getElementById(id)
      const idle = window.scrollY === lastY
      lastY = window.scrollY
      // Repeating this once scrolling has stopped does nothing if the target is already in place.
      if (target && (!started || idle)) { target.scrollIntoView({ behavior }); started = true }
      if (Date.now() > deadline) stop()
    }
    const timer = setInterval(check, CHECK_EVERY)
    const stop = () => {
      clearInterval(timer)
      USER_INPUT.forEach((type) => window.removeEventListener(type, stop))
    }
    USER_INPUT.forEach((type) => window.addEventListener(type, stop, { passive: true }))
    check()
    return stop
  }, [pathname, hash, key])

  return null
}

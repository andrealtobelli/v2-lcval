import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

let activeLenis = null

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function scrollToSection(target) {
  const element = typeof target === 'string'
    ? document.querySelector(target.startsWith('#') ? target : `#${target}`)
    : target
  if (!element) return

  // The header hides while scrolling down, so sections land flush with the top of the viewport.
  const offset = 0
  if (activeLenis) {
    activeLenis.scrollTo(element, { duration: 1.5, offset })
    return
  }

  const top = element.getBoundingClientRect().top + window.scrollY + offset
  window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

// Lenis caches the page height; call this after the page content is swapped.
export function refreshSmoothScroll() {
  activeLenis?.resize()
}

export function scrollToTop() {
  if (activeLenis) activeLenis.scrollTo(0, { immediate: true, force: true })
  window.scrollTo(0, 0)
}

export function startSmoothScroll() {
  if (prefersReducedMotion()) return () => {}
  const lenis = new Lenis({ lerp: 0.075, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1.25 })
  activeLenis = lenis
  let frame = requestAnimationFrame(function raf(time) {
    lenis.raf(time)
    frame = requestAnimationFrame(raf)
  })
  return () => {
    cancelAnimationFrame(frame)
    lenis.destroy()
    if (activeLenis === lenis) activeLenis = null
  }
}

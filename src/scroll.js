import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

let activeLenis = null

export function scrollToSection(target) {
  const element = typeof target === 'string'
    ? document.querySelector(target.startsWith('#') ? target : `#${target}`)
    : target
  if (!element) return

  const offset = window.matchMedia('(max-width: 760px)').matches ? -62 : -72
  if (activeLenis) {
    activeLenis.scrollTo(element, { duration: 1.5, offset })
    return
  }

  const top = element.getBoundingClientRect().top + window.scrollY + offset
  window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}

export function startSmoothScroll() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduceMotion) return () => {}
  const lenis = new Lenis({ lerp: 0.075, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1.25 })
  activeLenis = lenis
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis.destroy()
    if (activeLenis === lenis) activeLenis = null
  }
}

export { gsap, ScrollTrigger }

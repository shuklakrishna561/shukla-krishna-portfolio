import Lenis from "lenis"

let instance = null

export function startSmoothScroll() {
  if (instance) return instance
  if (typeof window === "undefined") return null
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (reduced) return null
  instance = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.exp(-t)),
    smoothWheel: true,
  })
  return instance
}

export function stopSmoothScroll() {
  if (!instance) return
  instance.destroy()
  instance = null
}

export function scrollToId(id, offset = -88) {
  const el = document.getElementById(id)
  if (!el) return
  if (instance) {
    instance.scrollTo(el, { offset, duration: 1.4 })
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" })
  }
}

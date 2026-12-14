import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Header from "./components/Header"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Journey from "./components/Journey"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import { scrollToId, startSmoothScroll, stopSmoothScroll } from "./lib/lenis"

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const barRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const lenis = startSmoothScroll()
    let raf = null

    if (lenis) {
      raf = (time) => lenis.raf(time * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)
      lenis.on("scroll", ScrollTrigger.update)
    }

    const revealEls = gsap.utils.toArray("[data-reveal]")
    let revealTimer = null
    let checkReveals = () => {}

    if (reduced) {
      revealEls.forEach((el) => {
        el.style.opacity = "1"
        el.style.transform = "none"
      })
    } else {
      gsap.set(revealEls, { opacity: 0, y: 34 })

      const groups = new Map()
      revealEls.forEach((el) => {
        const group = el.closest("[data-reveal-group]") || el
        if (!groups.has(group)) groups.set(group, [])
        groups.get(group).push(el)
      })

      checkReveals = () => {
        revealEls.forEach((el) => {
          if (el.dataset.revealed === "1") return
          const rect = el.getBoundingClientRect()
          if (!(rect.top < window.innerHeight * 0.92 && rect.bottom > 0)) return
          el.dataset.revealed = "1"
          const group = el.closest("[data-reveal-group]") || el
          const siblings = groups.get(group) || [el]
          const index = Math.max(0, siblings.indexOf(el))
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            delay: Math.min(index, 4) * 0.08,
          })
        })
      }

      window.addEventListener("scroll", checkReveals, { passive: true })
      window.addEventListener("load", checkReveals)
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(checkReveals)
      revealTimer = setTimeout(checkReveals, 900)
    }

    if (barRef.current) {
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          barRef.current.style.transform = `scaleX(${self.progress})`
        },
      })
    }

    const refresh = () => ScrollTrigger.refresh()
    let resizeTimer = setTimeout(refresh, 900)
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(refresh, 150)
    }
    window.addEventListener("load", refresh)
    window.addEventListener("resize", onResize)
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh)

    const onClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]')
      if (!anchor) return
      const id = anchor.getAttribute("href")
      if (id && id.length > 1) {
        event.preventDefault()
        scrollToId(id.slice(1))
      }
    }
    document.addEventListener("click", onClick)


    return () => {
      if (raf) gsap.ticker.remove(raf)
      stopSmoothScroll()
      window.removeEventListener("load", refresh)
      window.removeEventListener("resize", onResize)
      window.removeEventListener("load", checkReveals)
      window.removeEventListener("scroll", checkReveals)
      clearTimeout(resizeTimer)
      if (revealTimer) clearTimeout(revealTimer)
      document.removeEventListener("click", onClick)
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <div id="top">
      <div className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-white/5">
        <div
          ref={barRef}
          className="h-full origin-left scale-x-0 bg-gradient-to-r from-volt via-volt-soft to-aqua"
        />
      </div>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

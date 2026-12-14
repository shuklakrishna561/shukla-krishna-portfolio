import { Component, Suspense, useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { profile } from "../data/profile"
import { scrollToId } from "../lib/lenis"
import PortraitScene from "./PortraitScene"

gsap.registerPlugin(ScrollTrigger)

class CanvasBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (this.state.failed) {
      return (
        <img
          src={profile.portrait}
          alt="Portrait of Shukla Krishna"
          className="h-full w-full object-cover"
        />
      )
    }
    return this.props.children
  }
}

export default function Hero() {
  const sectionRef = useRef(null)
  const spinRef = useRef({ ry: 0, rx: 0, z: 6.2, s: 1 })
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 })
  const reduced = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ).current

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    if (!fine) return
    const onMove = (event) => {
      pointerRef.current.tx = (event.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.ty = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener("pointermove", onMove)
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  useEffect(() => {
    if (reduced) return

    const spin = spinRef.current

    const turn = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
      },
    })

    turn
      .to(spin, { ry: -24, z: 4.7, s: 1.03, duration: 1, ease: "none" }, 0)
      .to(spin, { ry: 26, z: 3.72, s: 1.085, duration: 1, ease: "none" }, 0.38)
      .to(spin, { ry: 0, z: 6.4, s: 1, duration: 1, ease: "none" }, 0.86)

    const copy = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "35% top",
        scrub: true,
      },
    })

    copy
      .to(".hero-copy-inner", { y: -70, opacity: 0, duration: 1, ease: "none" }, 0)
      .to(".hero-stage-inner", { scale: 0.96, opacity: 0.65, duration: 1, ease: "none" }, 0)

    const cue = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "18% top",
        scrub: true,
      },
    })
    cue.to(".scroll-cue", { opacity: 0, y: 18, duration: 1, ease: "none" }, 0)

    return () => {
      turn.scrollTrigger?.kill()
      copy.scrollTrigger?.kill()
      cue.scrollTrigger?.kill()
      turn.kill()
      copy.kill()
      cue.kill()
    }
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      className={`relative ${reduced ? "min-h-[100svh]" : "h-[280vh]"} bg-[radial-gradient(ellipse_at_72%_12%,rgba(124,92,255,0.18),transparent_55%),radial-gradient(ellipse_at_18%_82%,rgba(76,201,255,0.1),transparent_52%)]`}
    >
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden">
        <div className="wrap w-full">
          <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
            <div className="hero-copy-inner relative z-10 max-w-xl">
              <div className="eyebrow inline-flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-volt-soft shadow-[0_0_14px_rgba(167,139,250,0.9)]" />
                B.Tech CSE — Artificial Intelligence · Second year
              </div>

              <h1 className="mt-5 font-display text-[clamp(3rem,15vw,4.5rem)] font-semibold leading-[0.84] tracking-[-0.055em] lg:mt-6 lg:text-[clamp(3.5rem,7.6vw,6.8rem)]">
                <div>Shukla</div>
                <div className="mt-1 font-serif text-[1.06em] font-normal leading-[0.9] text-gradient">
                  Krishna
                </div>
              </h1>

              <div className="mt-5 flex items-center gap-4 text-[10px] uppercase tracking-[0.22em] text-white/45">
                <span className="h-px w-10 bg-gradient-to-r from-volt to-aqua" />
                <span>B.Tech CSE (AI) Student | Developer</span>
              </div>

              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/55 md:mt-6 md:text-base">
                I build calm, fast interfaces and small tools that turn ideas into something
                you can actually use.
              </p>

              <p className="mt-4 hidden font-serif text-lg italic text-white/70 md:block">
                “{profile.tagline}”
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button type="button" className="btn btn-primary" onClick={() => scrollToId("work")}>
                  View My Work
                  <span aria-hidden="true">↘</span>
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => scrollToId("about")}>
                  About Me
                </button>
              </div>

              <div className="mt-6 hidden items-center gap-5 text-[10px] uppercase tracking-[0.18em] text-white/30 md:flex">
                <span>Kanpur, India</span>
                <span className="h-1 w-1 rounded-full bg-white/20" />
                <span>Available for internships</span>
              </div>
            </div>

            <div className="hero-stage-inner relative mx-auto w-full max-w-[320px] lg:max-w-none lg:max-w-[520px]">
              <div className="absolute -inset-12 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22),transparent_62%)] blur-2xl" />

              <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.015] p-2 shadow-[0_40px_120px_-50px_rgba(0,0,0,0.95)] glow-purple backdrop-blur-xl">
                <div className="relative w-full" style={{ paddingTop: "100%" }}>
                  <div className="absolute inset-0 overflow-hidden rounded-[1.65rem] bg-[#0b0a12]">
                    <CanvasBoundary>
                    <PortraitScene spinRef={spinRef} pointerRef={pointerRef} reduced={reduced} />
                  </CanvasBoundary>

                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(7,7,11,0.9)_100%)]" />

                    <div className="pointer-events-none absolute inset-0 flex items-start justify-between p-4 text-[9px] uppercase tracking-[0.2em] text-white/45">
                      <span>Head study / 001</span>
                      <span>Scroll to turn</span>
                    </div>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                      <div>
                        <p className="text-[9px] uppercase tracking-[0.2em] text-white/45">
                          {profile.name}
                        </p>
                        <p className="font-serif text-lg italic text-white/75">Developer &amp; AI student</p>
                      </div>
                      <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/60">
                        ↗
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute -right-3 top-8 hidden h-20 w-px bg-gradient-to-b from-volt/70 to-transparent md:block" />
              <div className="pointer-events-none absolute -left-3 bottom-12 hidden h-28 w-px bg-gradient-to-b from-transparent to-aqua/60 md:block" />
            </div>
          </div>
        </div>

        <div className="scroll-cue pointer-events-none absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
          <span className="text-[9px] uppercase tracking-[0.3em] text-white/35">Scroll</span>
          <span className="relative h-12 w-px overflow-hidden bg-white/10">
            <span className="absolute left-0 top-0 h-1/2 w-px animate-scroll-dot bg-gradient-to-b from-transparent via-volt-soft to-white" />
          </span>
        </div>
      </div>
    </section>
  )
}

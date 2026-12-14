import { useRef, useState } from "react"
import { profile } from "../data/profile"

function TiltCard({ children, className = "" }) {
  const ref = useRef(null)

  const onMove = (event) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(1000px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(
      x * 8
    ).toFixed(2)}deg) translateY(-6px)`
    el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`)
    el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`)
  }

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = ""
  }

  return (
    <article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] transition-transform duration-500 ease-out will-change-transform [transform-style:preserve-3d] ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),rgba(139,92,246,0.14),transparent_62%)]" />
      {children}
    </article>
  )
}

function ForkFireVisual() {
  return (
    <div className="relative overflow-hidden rounded-[1.5rem] bg-[#e7dccb] p-6 text-[#1a110b]">
      <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#c9a06a]/40 blur-2xl" />
      <div className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[#8b5cf6]/15 blur-2xl" />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[9px] uppercase tracking-[0.24em] opacity-50">
              Vegetarian · Kanpur
            </p>
            <p className="mt-3 font-serif text-5xl leading-[0.9]">Fork &amp; Fire</p>
          </div>
          <span className="rounded-full border border-black/15 px-3 py-1 text-[9px] uppercase tracking-[0.18em]">
            Menu
          </span>
        </div>

        <div className="mt-9 flex items-center gap-3 text-[9px] uppercase tracking-[0.24em] opacity-55">
          <span className="h-px w-10 bg-current" />
          <span>Restaurant index</span>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {["Menu", "About", "Visit"].map((item) => (
            <span
              key={item}
              className="rounded-full border border-black/15 bg-white/35 px-3 py-1.5 text-[10px]"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between rounded-2xl bg-[#1a110b] px-4 py-3 text-[10px] uppercase tracking-[0.18em] text-[#e7dccb]">
          <span>Reserve a table</span>
          <span aria-hidden="true">↗</span>
        </div>
      </div>
    </div>
  )
}

function PortfolioVisual() {
  return (
    <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_50%_45%,rgba(139,92,246,0.28),transparent_62%)]">
      <div className="absolute h-44 w-44 rounded-full border border-volt-soft/25" />
      <div className="absolute h-64 w-64 rounded-full border border-dashed border-white/10" />
      <div className="absolute h-28 w-28 rounded-full bg-gradient-to-br from-volt/40 to-aqua/30 blur-xl" />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_40%,rgba(255,255,255,0.06)_48%,transparent_56%)]" />
      <div className="relative text-center">
        <p className="text-[9px] uppercase tracking-[0.3em] text-white/35">Interactive build</p>
        <p className="mt-3 font-serif text-4xl italic text-white/90">3D portfolio</p>
      </div>
      <span className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-white/15 text-white/50">
        ↗
      </span>
    </div>
  )
}

function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false)

  return (
    <TiltCard className="flex flex-col">
      <div className="flex-1 p-5 md:p-6">
        {index === 0 ? <ForkFireVisual /> : <PortfolioVisual />}
      </div>

      <div className="flex flex-1 flex-col p-5 pt-5 md:p-6">
        <div className="flex items-center justify-between gap-3 text-[9px] uppercase tracking-[0.2em] text-white/30">
          <span>
            0{index + 1} / {project.type}
          </span>
          <span>2026</span>
        </div>

        <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em]">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-white/45">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-white/45"
            >
              {item}
            </span>
          ))}
        </div>

        {open && (
          <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm text-white/55">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-volt-soft" />
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="text-[10px] uppercase tracking-[0.2em] text-volt-soft transition-opacity hover:opacity-70"
            aria-expanded={open}
          >
            {open ? "Close" : "Case study"}
            <span className="ml-2">{open ? "↑" : "↓"}</span>
          </button>

          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="text-[10px] uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
            >
              GitHub ↗
            </a>
          ) : (
            <span className="text-[9px] uppercase tracking-[0.18em] text-white/15">
              In progress
            </span>
          )}
        </div>
      </div>
    </TiltCard>
  )
}

export default function Projects() {
  return (
    <section id="work" className="relative scroll-mt-24 py-24 lg:py-36">
      <div className="wrap">
        <div data-reveal className="hairline pb-5">
          <div className="flex items-center justify-between gap-4">
            <span className="eyebrow">03 — Work</span>
            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-white/25 sm:block">
              Selected projects
            </span>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl font-display text-[clamp(2rem,4.4vw,3.7rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            Things I have <span className="font-serif text-[1.08em] font-normal italic text-gradient">built.</span>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-white/40">
            Small, real builds over speculative ideas. Each one started with a problem that
            needed to work.
          </p>
        </div>

        <div data-reveal-group className="mt-12 grid gap-4 lg:grid-cols-2">
          {profile.projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

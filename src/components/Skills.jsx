import { useRef } from "react"
import { profile } from "../data/profile"

function SkillCard({ skill, index }) {
  const ref = useRef(null)

  const onMove = (event) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(
      x * 9
    ).toFixed(2)}deg) translateY(-4px)`
    el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`)
    el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`)
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = ""
    el.style.setProperty("--mx", "50%")
    el.style.setProperty("--my", "50%")
  }

  return (
    <article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="skill-card group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 transition-transform duration-300 ease-out will-change-transform [transform-style:preserve-3d]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(240px circle at var(--mx,50%) var(--my,50%), rgba(139,92,246,0.18), transparent 65%)",
        }}
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] font-serif text-lg italic text-volt-soft">
            {skill.name.charAt(0)}
          </span>
          <span className="text-[10px] uppercase tracking-[0.18em] text-white/20">
            0{index + 1}
          </span>
        </div>
        <h3 className="mt-6 font-display text-lg font-semibold tracking-[-0.02em]">{skill.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/40">{skill.note}</p>
        <div className="mt-6 flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-white/25">
          <span className="h-1 w-6 rounded-full bg-gradient-to-r from-volt to-aqua" />
          <span>In use</span>
        </div>
      </div>
    </article>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-24 lg:py-36">
      <div className="wrap">
        <div data-reveal className="hairline pb-5">
          <div className="flex items-center justify-between gap-4">
            <span className="eyebrow">02 — Skills</span>
            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-white/25 sm:block">
              Tools & languages
            </span>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl font-display text-[clamp(2rem,4.4vw,3.7rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            A small toolkit, <span className="font-serif text-[1.08em] font-normal italic text-gradient">used properly.</span>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-white/40">
            The stack I reach for first — enough to build a real project, and curious enough
            to keep learning.
          </p>
        </div>

        <div data-reveal-group className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

import { profile } from "../data/profile"

const facts = [
  { label: "College", value: profile.college },
  { label: "University", value: profile.university },
  { label: "Branch", value: profile.branch },
  { label: "Year", value: profile.year },
  { label: "Location", value: "Kanpur, Uttar Pradesh" },
  { label: "Focus", value: "CS · AI · Web" },
]

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 lg:py-36">
      <div className="wrap">
        <div data-reveal className="hairline pb-5">
          <div className="flex items-center justify-between gap-4">
            <span className="eyebrow">01 — About</span>
            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-white/25 sm:block">
              Kanpur · India
            </span>
          </div>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div data-reveal className="relative">
            <div className="absolute -inset-10 bg-[radial-gradient(circle_at_50%_40%,rgba(139,92,246,0.24),transparent_65%)] blur-2xl" />
            <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.03] p-2 backdrop-blur-xl">
              <div className="relative overflow-hidden rounded-[1.6rem]">
                <img
                  src={profile.portrait}
                  alt="Portrait of Shukla Krishna"
                  className="aspect-square w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07070b]/75 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-white/50">{profile.name}</p>
                    <p className="font-serif text-2xl italic text-white/90">
                      {profile.year} · CSE (AI)
                    </p>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/60">
                    ↗
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between px-2 text-[9px] uppercase tracking-[0.2em] text-white/25">
              <span>Portrait — 2026</span>
              <span>{profile.college}</span>
            </div>
          </div>

          <div data-reveal>
            <h2 className="font-display text-[clamp(2rem,4.4vw,3.7rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              Second-year CSE (AI) student.{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-gradient">
                Building in public.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/55">
              I'm Shukla Krishna, a second-year B.Tech student in Computer Science and
              Engineering (Artificial Intelligence) at {profile.college}, Kanpur, affiliated with{" "}
              {profile.university}.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/55">
              I like the part of engineering where a problem turns into something that runs — a
              clean interface, a small tool, a script that saves an afternoon. Most of my work is
              project-driven and self-taught, and I would rather make something work well than make
              it look busy.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/55">
              Right now I'm exploring 3D web experiences, AI-assisted workflows and the
              fundamentals of Python and C.
            </p>

            <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-7 sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[9px] uppercase tracking-[0.2em] text-white/30">{fact.label}</dt>
                  <dd className="mt-1 text-sm text-white/75">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

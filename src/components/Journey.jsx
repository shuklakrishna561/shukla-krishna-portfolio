import { profile } from "../data/profile"

const tones = {
  Education: "text-volt-soft border-volt/25 bg-volt/10",
  Project: "text-aqua border-aqua/25 bg-aqua/10",
  Currently: "text-white/70 border-white/15 bg-white/5",
}

export default function Journey() {
  return (
    <section id="journey" className="relative scroll-mt-24 py-24 lg:py-36">
      <div className="wrap">
        <div data-reveal className="hairline pb-5">
          <div className="flex items-center justify-between gap-4">
            <span className="eyebrow">04 — Journey</span>
            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-white/25 sm:block">
              Education & building
            </span>
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div data-reveal>
            <h2 className="font-display text-[clamp(2rem,4.4vw,3.7rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              The path so far, <span className="font-serif text-[1.08em] font-normal italic text-gradient">in order.</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/40">
              No invented achievements — just the degree, the project and what I'm exploring
              next.
            </p>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/30">Currently</p>
              <p className="mt-2 font-serif text-xl italic text-white/80">
                Learning by shipping
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/35">
                Building this site and exploring 3D web experiences.
              </p>
            </div>
          </div>

          <div data-reveal className="relative ml-2 border-l border-white/10 lg:ml-4">
            {profile.journey.map((item) => (
              <div key={item.title} className="relative pb-8 pl-7 last:pb-0">
                <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-volt shadow-[0_0_16px_rgba(139,92,246,0.9)]" />
                <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.04]">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`rounded-full border px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] ${tones[item.kind] || tones.Currently}`}
                    >
                      {item.kind}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-white/25">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/40">{item.org}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/50">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

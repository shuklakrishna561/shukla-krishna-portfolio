import { profile } from "../data/profile"

export default function Contact() {
  const hasEmail = Boolean(profile.email)
  const hasGithub = Boolean(profile.github)
  const hasLinkedin = Boolean(profile.linkedin)

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 lg:py-40">
      <video
        src={profile.motionVideo}
        poster={profile.motionPoster}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.18] blur-2xl"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_5%,#07070b_72%)]" />

      <div className="wrap relative">
        <div data-reveal className="max-w-4xl">
          <span className="eyebrow">05 — Contact</span>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            Let's build something{" "}
            <span className="font-serif text-[1.06em] font-normal italic text-gradient">
              memorable.
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/50">
            Whether you have a project in mind, an internship opening, or just want to talk
            shop about AI and the web — the door is open.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            {hasEmail && (
              <a href={`mailto:${profile.email}`} className="btn btn-primary">
                Email me <span aria-hidden="true">↗</span>
              </a>
            )}
            {profile.cv && (
              <a href={profile.cv} download className="btn btn-ghost">
                Download CV <span aria-hidden="true">↘</span>
              </a>
            )}
            {hasLinkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            )}
            {hasGithub && (
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            )}
            {!hasEmail && !profile.cv && !hasLinkedin && !hasGithub && (
              <span className="btn btn-ghost cursor-default">Contact links coming soon</span>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.18em] text-white/35">
            <span>{profile.email}</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>{profile.phone}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

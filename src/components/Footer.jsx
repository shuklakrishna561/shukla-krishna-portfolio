import { profile } from "../data/profile"

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="wrap flex flex-col items-center justify-between gap-4 text-[9px] uppercase tracking-[0.2em] text-white/25 sm:flex-row">
        <p>© 2026 {profile.name}</p>
        <p className="text-white/15">Built with React, Three.js &amp; GSAP</p>
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault()
            document.getElementById("top")?.scrollIntoView({ behavior: "smooth" })
          }}
          className="text-white/40 transition-colors hover:text-white"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}

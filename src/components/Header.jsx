import { useEffect, useState } from "react"
import { profile } from "../data/profile"
import { scrollToId } from "../lib/lenis"

const links = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (id) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-white/10 bg-[#07070b]/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault()
            go("top")
          }}
          className="flex items-center gap-3"
          aria-label="Shukla Krishna — back to top"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full border border-volt/40 bg-volt/10 font-serif text-lg italic text-volt-soft">
            S
          </span>
          <span className="text-sm font-semibold tracking-[-0.01em]">
            Shukla <span className="font-serif text-base italic font-normal text-volt-soft">Krishna</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(event) => {
                event.preventDefault()
                go(link.id)
              }}
              className="text-[10px] uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button type="button" className="btn btn-primary hidden px-4 py-2.5 text-[10px] sm:inline-flex" onClick={() => go("contact")}>
            Let's talk
          </button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/70 md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 bg-[#07070b]/95 backdrop-blur-xl md:hidden">
          <div className="wrap flex flex-col gap-1 py-4">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) => {
                  event.preventDefault()
                  go(link.id)
                }}
                className="py-2.5 text-sm text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button type="button" className="btn btn-ghost mt-2 justify-start" onClick={() => go("contact")}>
              Let's talk
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

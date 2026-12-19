# Shukla Krishna — Developer & AI Student

A premium, scroll-driven portfolio built with React, Vite, Three.js, GSAP ScrollTrigger and Lenis.

Live: https://krishnaportfolio-c682bf.netlify.app · Code: https://github.com/shuklakrishna561/shukla-krishna-portfolio

The hero is a live WebGL portrait built from a single photo: a textured plane with echo/halo layers, dust, a pointer-reactive light and a camera that follows the scroll. Scrolling turns the head a full 360° in two equal 180° steps (0 → 180 → 360), while the lens pushes in and pulls out.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

## What's inside

- **Hero** — WebGL portrait, scroll-synced 360° turn in two 180° steps (0 → 180 → 360, capped at 360), camera move (6.4 → 4.7 → 6.4), pointer parallax, echo/halo/dust layers, and a “Scroll to turn · 360°” cue. At 180° the card shows its dark back; at 0°/360° the face is visible.
- **About** — short bio, education, and the story behind the site.
- **Skills** — animated cards: Python, C, HTML, CSS, JavaScript, Excel, AI Tools.
- **Work** — tilt-on-mouse project cards (Fork & Fire, this site).
- **Journey** — education / project / currently timeline.
- **Contact** — cinematic section with the rotating video as a blurred ambient background and a link area.
- **Responsive** — desktop two-column hero, compact mobile hero (name, copy and portrait all in the first screen), no horizontal overflow.
- **Reduced motion** — when `prefers-reduced-motion: reduce` is set, the portrait is static and all content is visible immediately.

## Customize

Everything personal lives in `src/data/profile.js`:

- `name`, `role`, `tagline`, `location`, `email`, `phone`, `github`, `linkedin`, `cv`
- `skills` — add or rename cards
- `projects` — title, description, tech, highlights, `repo` link
- `journey` — timeline entries

Assets:

- `public/assets/portrait.webp` — the face photo used by the 3D scene (keep a similar crop/aspect; replace and rebuild).
- `public/assets/poster.webp` — poster for the contact video.
- `public/assets/turn.mp4` — the rotating video used as the contact background.
- `public/assets/cv.pdf` — the CV linked from the Contact section.

The Contact section shows Email, Download CV, LinkedIn and GitHub from `profile.js`.

## Notes on the 3D face

A single photo does not contain every angle of a face, so this is deliberately a **2.5D photo-based scene** rather than a photogrammetry/scan model: the photo is a textured surface, with echo layers, parallax and a scroll-driven turn/camera move. At 180° the scene intentionally shows the dark back of the card, because a single photo has no back-of-head data; at 0°/360° the face is visible. No facial features are invented or replaced. If you want a true turntable 3D model, feed multiple photos (or a scan) into a reconstruction tool and replace `portrait.webp` with the resulting model/texture.

## Structure

```
index.html
vite.config.js
src/
  main.jsx
  App.jsx
  index.css
  data/profile.js
  lib/lenis.js
  components/
    Header.jsx
    Hero.jsx
    PortraitScene.jsx   # Three.js scene (manual renderer for deterministic sizing)
    About.jsx
    Skills.jsx
    Projects.jsx
    Journey.jsx
    Contact.jsx
    Footer.jsx
```

All assets are local; there are no external image or CDN dependencies.

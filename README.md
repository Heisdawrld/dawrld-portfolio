# DAWRLD — 3D Portfolio

A single-page 3D portfolio for **DAWRLD**, built as a scroll journey through space:
an orbiting hero, a flight corridor past client monoliths, an orbiting gallery of live
demos, an explorable 3D archive room, a vault of private work and a contact portal.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- React Three Fiber, drei, three.js and @react-three/postprocessing (bloom, aberration, grain, vignette)
- Tailwind CSS v4, Framer Motion, Lenis smooth scroll, GSAP ScrollTrigger
- Deploy target: Vercel (free tier)

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

## Content

All projects, links and one-liners live in `src/data/projects.ts`:

- **Client platforms** (2): Dwell Spaces Hospitality, Engrite Innovations
- **Live demos** (4): score-phantom, Neuralbet, AION, ULSESA-
- **Public repos** (13 more, 19 total) listed on the shelf
- **Vault**: 18 private entries, shown as locked cards

Socials: [GitHub](https://github.com/Heisdawrld) · [Instagram](https://www.instagram.com/iam_dawrld/)

## Things to play with

- Drag the hero to orbit the name.
- Scroll to fly the camera through every sector.
- In **The Room**: click to explore, WASD to move, mouse to look, Esc to exit.
  On touch screens: joystick to move, drag on the right to look (no pointer lock needed).
  Click the floating cube for confetti. Type the Konami code (↑↑↓↓←→←→BA) anywhere
  to invert gravity.
- `T` switches theme (VOID / ACID / EMBER), `M` toggles sound, `?` shows the shortcuts.

## Deploy

The project ships with `netlify.toml` (Next.js runtime, Node 22). Either:

1. **Netlify UI** — app.netlify.com → *Add new site* → *Import an existing project* → pick the
   `dawrld-portfolio` GitHub repo. Everything is auto-detected; hit deploy.
2. **CLI** — `npx netlify-cli login`, then `npx netlify-cli deploy --build --prod`.

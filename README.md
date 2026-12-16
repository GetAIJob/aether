# ÆTHER — Premium Homepage Concept

A premium homepage concept designed to immediately captivate your audience and elevate your brand's digital presence.

**Live preview:** https://aether.risesitelab.com

## The concept

Forget standard, boring templates. ÆTHER is built for brands that refuse to blend in. Soft volumetric lighting, deep atmospheric space, and smooth parallax scrolling create a cinematic, memorable user experience from the very first second.

**Key design highlights:**

- **High-end aesthetics** — a warm, dark UI with amber accents for a premium feel
- **Cinematic motion** — smooth transitions and reactive micro-interactions that keep users scrolling
- **Flawless usability** — beneath the cinematic visuals, a clean, intuitive layout that is easy to navigate

## Stack

- Vite 5 + React 18 + TypeScript (strict), pre-rendered to static HTML
- Tailwind CSS v4 (CSS-first `@theme`)
- React Three Fiber + three.js, bloom via `@react-three/postprocessing` on desktop
- GSAP + ScrollTrigger, Lenis smooth scroll on fine pointers
- Self-hosted Fraunces and JetBrains Mono (SIL OFL)

## Develop

```bash
npm ci
npm run dev        # ?tier=high|low forces a GPU tier in dev
```

## Deploy

```bash
npm run build      # includes the prerender and palette gates
npx wrangler pages deploy dist --project-name=aether --branch=main
```

Contact: https://risesitelab.com/#contact

By GrowthSite · MMXXVI

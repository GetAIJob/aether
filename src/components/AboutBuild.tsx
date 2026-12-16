const stack = [
  'React 18 and Vite, pre-rendered to static HTML',
  'React Three Fiber and three.js, with a bloom pass on desktop',
  'GSAP with ScrollTrigger for scroll choreography',
  'Fraunces for display type and JetBrains Mono for labels',
]

export default function AboutBuild() {
  return (
    <section id="about-build" aria-labelledby="about-build-title" className="px-6 md:px-14 pt-10">
      <div className="mx-auto max-w-[68ch] border-t border-ink/10 pt-12 font-display font-light text-lg leading-relaxed text-ink-body">
        <h2 id="about-build-title" className="font-mono text-[11px] tracking-[0.3em] uppercase text-ink mb-6">About this build — Architecture &amp; Stack</h2>
        <p>
          ÆTHER is a premium homepage concept for brands that sell on atmosphere: a warm, dark, ceremonial space built around a refractive amber sphere. Six design pillars carry the argument, from composition to pacing, and a closing section turns attention into an enquiry. It shows how cinematic 3D can sit inside a clear page structure with a real call to action rather than ending in a dead scroll.
        </p>
        <p className="mt-6 font-mono text-[10px] tracking-[0.4em] uppercase text-ink">Stack</p>
        <ul className="mt-3 list-disc pl-5">
          {stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="mt-6">
          Headings and body copy are real HTML above the canvas, and a soft vignette keeps text legible over the wireframe. Mobile uses a stacked label layout, a menu and a persistent call to action. When the visitor prefers reduced motion, the animation loop stops entirely and the scene shows a single frame.
        </p>
        <p className="mt-6">
          Want a luxury 3D website for your brand?{' '}
          <a href="https://risesitelab.com/#contact" target="_blank" rel="noopener" className="inline-block py-1 underline text-ink">Contact GrowthSite</a>.
        </p>
      </div>
    </section>
  )
}

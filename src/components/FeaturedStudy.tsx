import { useRef, type CSSProperties } from 'react'
import { useGsapMedia } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/lib/media'

const paragraphs = [
  'Motion is not decoration — it is narrative. The way a page tells your visitor where to look, what to feel, and what to do next. Æther treats every transition as a sentence in that story.',
  'From the first hero reveal to the smallest hover, every animation is tuned for a single quality: confidence. Nothing rushes. Nothing lags. The page breathes with the scroll.',
  'The result reads as genuinely cinematic — not because motion was added, but because nothing arbitrary has been left in. Your brand feels considered, from the opening frame onwards.',
]

const facts = [
  ['Focus', 'Motion & interaction'],
  ['Approach', 'Scroll-tied parallax'],
  ['Crafted', 'MMXXVI'],
  ['Performance', 'Pauses when off-screen'],
]

const label = 'font-mono text-[10px] tracking-[0.4em] uppercase'

export default function FeaturedStudy() {
  const section = useRef<HTMLElement>(null)
  const title = useRef<HTMLDivElement>(null)
  const numeral = useRef<HTMLDivElement>(null)
  const glow = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useGsapMedia(!reduced, '(prefers-reduced-motion: no-preference)', ({ gsap }) => {
    const scrollTrigger = { trigger: section.current, start: 'top bottom', end: 'bottom top', scrub: true }
    gsap.fromTo(title.current, { yPercent: 6 }, { yPercent: -6, ease: 'none', scrollTrigger })
    gsap.fromTo(numeral.current, { yPercent: 0 }, { yPercent: -30, ease: 'none', scrollTrigger })
    gsap.timeline({ scrollTrigger })
      .fromTo(glow.current, { opacity: 0.3 }, { opacity: 1, ease: 'none' })
      .to(glow.current, { opacity: 0.3, ease: 'none' })
  })

  return (
    <section ref={section} id="study-ii" aria-labelledby="featured-title" className="relative py-28 md:py-44 px-6 md:px-14 overflow-hidden" style={{ background: "url('/img/grain.webp'), linear-gradient(180deg, #0A0908 0%, #131110 50%, #0A0908 100%)" }}>
      <div ref={glow} aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] rounded-full blur-[40px]" style={{ background: 'radial-gradient(circle, rgba(212,165,116,0.10) 0%, transparent 60%)' }} />
      </div>
      <div ref={numeral} aria-hidden="true" className="absolute top-0 inset-x-0 flex justify-center font-display font-light text-[60vw] leading-[0.78] tracking-[-0.06em] text-amber/5 select-none pointer-events-none">II</div>

      <div className="max-w-[80rem] mx-auto relative z-10">
        <div className={`${label} flex items-baseline justify-between gap-4 mb-16 text-ink-meta`}>
          <p>§ 03 — Featured pillar</p>
          <p className="text-right">Cinematic motion</p>
        </div>

        <div ref={title} className="grid grid-cols-12 gap-y-8 md:gap-8 mb-24">
          <div className="col-span-12 md:col-span-4">
            <p className={`${label} mb-4 text-amber`}>Pillar · II</p>
            <h2 id="featured-title" className="font-display font-light text-5xl md:text-6xl leading-[0.9] tracking-[-0.04em] text-ink">
              Cinematic
              <br />
              <span className="italic">motion.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6">
            {paragraphs.map((p, i) => (
              <p key={i} data-reveal style={{ '--rd': `${0.1 * i}s` } as CSSProperties} className={`font-display font-light text-xl md:text-2xl leading-[1.5] mb-8 last:mb-0 text-ink-body ${i === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-7xl md:first-letter:text-8xl first-letter:leading-[0.85] first-letter:text-amber' : ''}`}>
                {p}
              </p>
            ))}
          </div>
        </div>

        <dl data-reveal className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 border-t border-ink/10">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className={`${label} mb-2 text-ink-meta`}>{k}</dt>
              <dd className="font-display font-normal text-xl text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

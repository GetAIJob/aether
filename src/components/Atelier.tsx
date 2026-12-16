import { useRef, type CSSProperties } from 'react'
import { useGsapMedia } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/lib/media'

const essay = [
  'Æther is a premium homepage concept by GrowthSite — an independent studio building innovative, modern websites for brands that want to stand out from their competitors.',
  'Every concept is considered end-to-end: visual system, motion language, interaction, performance. We treat your homepage as a single crafted artifact — not a template to be filled in.',
  'We accept a small number of commissions each year. If you are looking for a homepage that genuinely captivates and elevates your brand, please say hello.',
]

const facts = [
  ['Studio', 'GrowthSite'],
  ['Practice', 'Premium web design'],
  ['Based', 'Remote studio'],
  ['Commissions', 'Now open'],
]

const label = 'font-mono text-[10px] tracking-[0.4em] uppercase text-ink-meta'

export default function Atelier() {
  const art = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useGsapMedia(!reduced, '(prefers-reduced-motion: no-preference)', ({ gsap }) => {
    gsap.from(art.current, { scale: 0.85, opacity: 0, duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: art.current, start: 'top 90%', once: true } })
  })

  return (
    <section id="atelier" aria-labelledby="atelier-title" className="relative py-28 md:py-44 px-6 md:px-14">
      <div className="max-w-[88rem] mx-auto">
        <div className={`${label} flex items-baseline justify-between gap-4 mb-12 md:mb-20`}>
          <p>§ 09 — Atelier</p>
          <p className="text-right">Behind the concept</p>
        </div>

        <div className="grid grid-cols-12 gap-y-14 lg:gap-12">
          <div className="col-span-12 lg:col-span-5">
            <div aria-hidden="true" className="relative aspect-[4/5] overflow-hidden" style={{ background: 'linear-gradient(160deg, #131110 0%, #1F1B17 100%)' }}>
              <div ref={art} className="absolute inset-0">
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] aspect-square rounded-full blur-[0.5px]" style={{ background: 'radial-gradient(circle at 35% 35%, #E8C9A0 0%, #D4A574 35%, #B8884E 70%, transparent 100%)' }} />
                <div className="absolute left-0 right-0 top-[58%] h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(244,241,232,0.4), transparent)' }} />
                <div className="absolute top-[20%] bottom-[20%] left-[15%] w-px" style={{ background: 'linear-gradient(to bottom, transparent, rgba(244,241,232,0.25), transparent)' }} />
                <div className={`${label} absolute top-6 right-6`}>Plate XII</div>
                <div className={`${label} absolute bottom-6 right-6`}>Composition No.3</div>
                <div className="absolute top-6 left-6 font-display font-light text-7xl leading-none text-ink/15">4</div>
                <div className="grain absolute inset-0" />
              </div>
            </div>
            <p className={`${label} mt-4`}>Plate XII — Composition No.3 · Mixed media on dark ground · MMXXVI</p>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h2 id="atelier-title" data-reveal className="font-display font-light text-5xl md:text-6xl lg:text-7xl leading-[0.92] tracking-[-0.04em] mb-10 text-ink">
              Built by
              <br />
              <span className="italic">a small studio.</span>
            </h2>
            <div className="space-y-7 max-w-[34rem]">
              {essay.map((p, i) => (
                <p key={i} data-reveal style={{ '--rd': `${0.1 * i + 0.2}s` } as CSSProperties} className="font-display font-light text-lg md:text-xl leading-relaxed text-ink-body">{p}</p>
              ))}
            </div>
            <dl data-reveal className="mt-14 grid grid-cols-2 gap-8 max-w-[28rem]">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className={`${label} mb-2`}>{k}</dt>
                  <dd className={`font-display text-xl ${k === 'Commissions' ? 'text-amber' : 'text-ink'}`}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

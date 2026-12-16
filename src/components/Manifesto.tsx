import { useRef } from 'react'
import { useGsapMedia } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/lib/media'

const sentence = 'Forget standard, boring templates. Æther is built for brands that refuse to blend in — soft volumetric lighting, deep atmospheric space, and smooth parallax scrolling create a cinematic, memorable experience from the very first second. Beneath the craft, a clean and intuitive layout that is effortless to navigate.'

export default function Manifesto() {
  const text = useRef<HTMLParagraphElement>(null)
  const reduced = usePrefersReducedMotion()

  // The server HTML holds one text node; words are split on the client, only for the stagger.
  useGsapMedia(!reduced, '(prefers-reduced-motion: no-preference)', ({ gsap }) => {
    const p = text.current!
    const words = sentence.split(' ').map((w) => Object.assign(document.createElement('span'), { textContent: w, className: 'inline-block' }))
    p.replaceChildren(...words.flatMap((w, i) => (i ? [' ', w] : [w])))
    gsap.from(words, { opacity: 0, y: 14, duration: 0.5, stagger: 0.04, ease: 'power1.out', scrollTrigger: { trigger: p, start: 'top 85%', once: true } })
    return () => { p.textContent = sentence }
  })

  return (
    <section id="manifesto" aria-labelledby="manifesto-title" className="relative py-28 md:py-48 px-6 md:px-14">
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20" style={{ background: 'linear-gradient(to bottom, transparent, rgba(244,241,232,0.18))' }} />
      <div className="max-w-[80rem] mx-auto">
        <div className="flex items-baseline justify-between gap-4 font-mono text-[10px] tracking-[0.4em] uppercase mb-12 md:mb-20 text-ink-meta">
          <h2 id="manifesto-title">§ 01 — The concept</h2>
          <p className="hidden md:block">For brands that stand out</p>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div aria-hidden="true" className="col-span-12 md:col-span-3">
            <div data-reveal className="font-display font-light text-[12rem] md:text-[18rem] lg:text-[22rem] leading-[0.78] tracking-[-0.06em] text-amber">F</div>
            <div className="mt-4 font-mono text-[10px] tracking-[0.4em] uppercase text-ink-meta">The first word</div>
          </div>
          <div className="col-span-12 md:col-span-8 md:col-start-5 mt-6">
            <p ref={text} className="font-display font-light text-2xl md:text-3xl lg:text-4xl leading-[1.35] text-ink-body">{sentence}</p>
            <div data-reveal className="mt-14 flex items-center gap-6">
              <div aria-hidden="true" className="hairline flex-1" />
              <p className="font-display italic text-base text-ink-meta">— The Æther concept, MMXXVI</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import type { CSSProperties } from 'react'
import { studies, type Study } from '@/data/studies'
import Arrow from './Arrow'

const layout = ['md:col-span-7', 'md:col-span-5 md:mt-24', 'md:col-span-4', 'md:col-span-8 md:mt-12', 'md:col-span-7', 'md:col-span-5 md:mt-16']
const label = 'font-mono text-[10px] tracking-[0.4em] uppercase text-ink-meta'

function Pillar({ s, linked }: { s: Study; linked: boolean }) {
  const body = (
    <>
      <div className="card relative aspect-[5/4] overflow-hidden">
        <div aria-hidden="true" className="card-num absolute inset-0 flex items-center justify-center font-display font-light text-[14rem] lg:text-[22rem] leading-none select-none">{s.numeral}</div>
        <div aria-hidden="true" className="card-glow absolute inset-0" />
        <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className={`${label} mb-2`}>Pillar · {s.numeral} · {s.year}</div>
            <h3 className="font-display font-normal text-xl md:text-2xl leading-tight text-ink">{s.title}</h3>
          </div>
          {linked && (
            <span className="whitespace-nowrap font-mono text-[10px] tracking-[0.3em] uppercase text-amber">
              Read the study<Arrow d="down" />
            </span>
          )}
        </div>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-4">
        <p className="col-span-2 font-display italic font-light text-base md:text-lg leading-relaxed text-ink-strong">{s.caption}</p>
        <span className={`${label} text-right pt-1`}>{s.medium}</span>
      </div>
    </>
  )
  return linked ? (
    <a href="#study-ii" data-cursor="pointer" className="block">{body}</a>
  ) : (
    <article>{body}</article>
  )
}

export default function IndexOfStudies() {
  return (
    <section id="index" aria-labelledby="index-title" className="relative py-24 md:py-40 px-6 md:px-14 overflow-hidden">
      <div aria-hidden="true" className="absolute -top-10 right-8 md:right-14 font-display font-light text-[36vw] leading-[0.78] text-amber/5 select-none pointer-events-none">VI</div>

      <div className="max-w-[88rem] mx-auto relative z-10">
        <div className="flex items-end justify-between gap-8 mb-16 md:mb-24">
          <div>
            <p className={`${label} mb-6`}>§ 02 — Design highlights</p>
            <h2 id="index-title" className="font-display font-light text-5xl sm:text-6xl md:text-8xl lg:text-[8.5rem] leading-[0.9] tracking-[-0.04em] text-ink">
              Six <span className="italic text-amber-gradient pr-1">pillars</span>,
              <br />
              one experience.
            </h2>
          </div>
          <p className="hidden lg:block max-w-[18rem] text-right font-display text-base leading-relaxed text-ink-meta">
            Each pillar shapes a distinct layer of the experience. Together they make a homepage your visitors remember.
          </p>
        </div>

        <ul className="grid grid-cols-12 gap-x-6 gap-y-12">
          {studies.map((s, i) => (
            <li key={s.numeral} data-reveal style={{ '--rd': `${0.04 * i}s` } as CSSProperties} className={`pillar col-span-12 ${layout[i]}`}>
              <Pillar s={s} linked={s.numeral === 'II'} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

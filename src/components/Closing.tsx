import Arrow from './Arrow'

const label = 'font-mono text-[10px] tracking-[0.4em] uppercase text-ink-meta'

export default function Closing() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-28 md:py-48 px-6 md:px-14 overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 70%, rgba(212,165,116,0.07) 0%, transparent 60%)' }} />

      <div className="max-w-[80rem] mx-auto relative z-10">
        <div className={`${label} flex items-baseline justify-between gap-4 mb-16 md:mb-24`}>
          <p>§ 10 — Begin</p>
          <p className="text-right">Your homepage, elevated</p>
        </div>

        <div data-reveal className="text-center">
          <p className="font-display font-light text-2xl md:text-3xl leading-relaxed mb-10 text-ink-strong">
            For commissions, questions,
            <br />
            or to put your brand in front of this kind of experience —
          </p>
          <h2 id="contact-title" className="font-display font-light text-6xl md:text-8xl lg:text-[9rem] leading-[0.95] tracking-[-0.04em] text-ink">
            <span className="italic">let's</span> talk.
          </h2>
        </div>

        <div data-reveal className="mt-16 flex justify-center">
          <a href="https://risesitelab.com/#contact" target="_blank" rel="noopener" data-cursor="pointer" className="flex min-h-11 items-center px-8 py-5 border border-amber/40 bg-amber/5 font-display font-normal text-2xl md:text-3xl text-ink hover:border-amber">
            Start a project<Arrow d="out" />
          </a>
        </div>

        <div data-reveal className="mt-24 md:mt-32 flex flex-col items-center gap-4">
          <div aria-hidden="true" className="hairline w-32" />
          <div aria-hidden="true" className="font-display font-light text-amber-gradient text-3xl">Æ</div>
          <p className={`${label} text-center`}>Premium homepage concept · MMXXVI</p>
        </div>
      </div>
    </section>
  )
}

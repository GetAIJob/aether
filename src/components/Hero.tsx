import { Suspense, lazy, useEffect, useRef, useState, type CSSProperties } from 'react'
import ErrorBoundary from './ErrorBoundary'
import { useGsapMedia } from '@/lib/gsap'
import { usePrefersReducedMotion } from '@/lib/media'
import { heroExit } from '@/lib/pointer'

const HeroScene = lazy(() => import('./three/HeroScene'))

const delay = (s: number) => ({ '--rd': `${s}s` }) as CSSProperties
const meta = 'font-mono text-[10px] tracking-[0.4em] uppercase text-ink-meta hero-legible sm:absolute sm:z-10'

/** three r163+ needs WebGL2. Without it the CSS stage stays and nothing is logged. */
const hasWebGL = () => {
  const gl = document.createElement('canvas').getContext('webgl2')
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  return !!gl
}

/** True once the page has loaded and the main thread is idle. */
function useIdleAfterLoad() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let idle = 0
    let timer = 0
    const done = () => setReady(hasWebGL())
    const go = () => {
      if (window.requestIdleCallback) idle = window.requestIdleCallback(done, { timeout: 1500 })
      else timer = window.setTimeout(done, 200)
    }
    if (document.readyState === 'complete') go()
    else window.addEventListener('load', go, { once: true })
    return () => {
      window.removeEventListener('load', go)
      if (idle) window.cancelIdleCallback(idle)
      window.clearTimeout(timer)
    }
  }, [])
  return ready
}

export default function Hero() {
  const section = useRef<HTMLElement>(null)
  const ready = useIdleAfterLoad()
  const reduced = usePrefersReducedMotion()

  useGsapMedia(!reduced, '(prefers-reduced-motion: no-preference)', ({ ScrollTrigger }) => {
    const write = (p: number) => {
      heroExit.value = p
      section.current?.style.setProperty('--hp', p.toFixed(3))
    }
    ScrollTrigger.create({ trigger: section.current, start: 'top top', end: 'bottom top', scrub: true, onUpdate: (s) => write(s.progress) })
    return () => write(0)
  })

  return (
    <section ref={section} id="top" aria-labelledby="hero-title" data-anim className="relative flex min-h-[100svh] w-full flex-col overflow-hidden">
      {/* 3D stage: a CSS stage first (no layout shift), the canvas is added after first paint */}
      <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 55%, #1F1B17 0%, #0A0908 70%)' }} />
      <div aria-hidden="true" className="absolute inset-0">
        {ready && (
          <ErrorBoundary>
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </ErrorBoundary>
        )}
      </div>
      {/* amber wash, then a centre-band vignette so the copy stays legible over the wireframes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 60%, rgba(212,165,116,0.10) 0%, transparent 55%)' }} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse 46% 30% at 50% 52%, rgba(10,9,8,0.55) 0%, rgba(10,9,8,0.4) 55%, transparent 100%)' }} />

      <div className={`${meta} relative z-10 px-6 pt-24 short:pt-20 sm:p-0 sm:top-28 sm:left-14`}>
        <div>Æther · MMXXVI</div>
        <div className="mt-1">Premium homepage concept</div>
      </div>

      <div className="hero-copy pointer-events-none relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-8 short:py-4 text-center sm:absolute sm:inset-0 sm:py-0">
        <p className="rise hero-legible font-mono text-[10px] tracking-[0.3em] sm:tracking-[0.5em] uppercase mb-8 short:mb-4 text-ink-body" style={delay(0.2)}>
          — A premium homepage concept —
        </p>
        <h1 id="hero-title" className="fade font-display font-light text-[22vw] md:text-[14vw] lg:text-[11vw] leading-[0.85] tracking-[-0.04em] text-ink">
          <span className="text-amber-gradient">Æ</span>ther
        </h1>
        <p className="rise hero-legible font-display italic font-normal text-xl md:text-2xl mt-6 max-w-md short:mt-3 short:text-lg text-ink-body" style={delay(0.9)}>
          Captivate your audience. Elevate your brand.
        </p>
        <div className="rise mt-8 short:mt-4" style={delay(1.2)}>
          <a href="#index" data-cursor="pointer" className="pointer-events-auto flex min-h-11 items-center border border-amber bg-bg/70 px-5 font-mono text-[10px] tracking-[0.3em] sm:tracking-[0.4em] uppercase text-ink">
            Explore the six pillars
          </a>
        </div>
      </div>

      <div aria-hidden="true" className="fade pointer-events-none absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 font-mono text-[10px] tracking-[0.4em] uppercase text-ink-meta md:flex" style={delay(1.6)}>
        <span>Scroll</span>
        <span className="cue-line h-8 w-px" style={{ background: 'linear-gradient(to bottom, #D4A574, transparent)' }} />
      </div>

      <div className="relative z-10 flex flex-col gap-3 px-6 pb-36 pt-6 short:pt-2 short:gap-1 max-sm:bg-linear-to-b max-sm:from-transparent max-sm:via-bg/80 max-sm:via-20% max-sm:to-bg/60 sm:contents">
        <div className={`${meta} sm:top-28 sm:right-14 sm:text-right`}>
          <div>Six design pillars</div>
          <div className="mt-1">Live preview</div>
        </div>
        <div className={`${meta} sm:bottom-24 md:bottom-16 sm:left-14`}>
          <div>Crafted by</div>
          <div className="mt-1 text-ink-strong">GrowthSite</div>
        </div>
        <div className={`${meta} sm:bottom-24 md:bottom-16 sm:right-14 sm:text-right`}>
          <div>Interactive prototype</div>
          <div className="mt-1 text-ink-strong">aether.risesitelab.com</div>
        </div>
      </div>
    </section>
  )
}

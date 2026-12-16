import { useCallback, useEffect, useRef, useState } from 'react'
import { lockScroll, unlockScroll } from '@/lib/scroll'

const links = [
  { href: '#manifesto', label: 'Concept' },
  { href: '#index', label: 'Pillars' },
  { href: '#atelier', label: 'Studio' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [time, setTime] = useState('')
  const [open, setOpen] = useState(false)
  const sentinel = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const sheet = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting))
    io.observe(sentinel.current!)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const update = () => {
      const d = new Date()
      setTime(`${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')} UTC`)
    }
    update()
    const id = setInterval(update, 30_000)
    return () => clearInterval(id)
  }, [])

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return
    const behind = document.querySelectorAll('#main, #about-build, #site-footer, #brand, #cta-pill, .gs-demo-bar, .skip-link')
    behind.forEach((el) => el.setAttribute('inert', ''))
    lockScroll()
    const trigger = button.current!
    const items = () => [trigger, ...sheet.current!.querySelectorAll<HTMLElement>('a')]
    items()[1]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return close()
      if (e.key !== 'Tab') return
      const all = items()
      const i = all.indexOf(document.activeElement as HTMLElement)
      e.preventDefault()
      all[(i + (e.shiftKey ? -1 : 1) + all.length) % all.length].focus()
    }
    const wide = window.matchMedia('(min-width: 768px)')
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    window.addEventListener('hashchange', close)
    return () => {
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
      window.removeEventListener('hashchange', close)
      behind.forEach((el) => el.removeAttribute('inert'))
      unlockScroll()
      trigger.focus({ preventScroll: true })
    }
  }, [open, close])

  return (
    <>
      <div ref={sentinel} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-20 w-px" />
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-300 ${scrolled && !open ? 'opacity-100 backdrop-blur-md' : 'opacity-0'}`}
          style={{ background: 'linear-gradient(to bottom, rgba(10,9,8,0.96) 0%, rgba(10,9,8,0.9) 65%, rgba(10,9,8,0) 100%)' }}
        />
        <div className="relative flex items-center justify-between px-6 md:px-8 lg:px-14 pb-4" style={{ paddingTop: 'max(16px, env(safe-area-inset-top))' }}>
          <a id="brand" href="#top" className="flex min-h-11 min-w-11 items-center gap-3">
            <span className="font-display text-2xl leading-8 tracking-tight text-ink">Æ</span>
            <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-ink-meta md:max-lg:sr-only">ther / Concept</span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-6 lg:gap-8 xl:gap-10 font-mono text-[10px] tracking-[0.25em] lg:tracking-[0.4em] uppercase text-ink-strong">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="draw-underline py-2">{l.label}</a>
            ))}
            <a href="#contact" className="flex min-h-11 items-center whitespace-nowrap border border-amber px-4 text-amber">Start a project</a>
          </nav>

          <div className="hidden xl:flex items-center gap-4 whitespace-nowrap font-mono text-[10px] tracking-[0.4em] uppercase text-ink-meta">
            <span aria-hidden="true" className="w-[15ch] text-right">{time}</span>
            <span aria-hidden="true" className="w-px h-3 bg-ink/20" />
            <span>MMXXVI</span>
          </div>

          <button
            ref={button}
            type="button"
            className="md:hidden flex h-11 w-11 flex-col items-center justify-center gap-1.5"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`h-px w-6 bg-ink transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`h-px w-6 bg-ink transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </header>

      <div
        id="mobile-nav"
        ref={sheet}
        hidden={!open}
        className="grain fixed inset-0 z-[48] overflow-y-auto bg-bg md:hidden"
        style={{ padding: 'calc(env(safe-area-inset-top) + 6rem) calc(env(safe-area-inset-right) + 1.5rem) calc(env(safe-area-inset-bottom) + 2rem) calc(env(safe-area-inset-left) + 1.5rem)' }}
        onClick={(e) => { if (e.target === e.currentTarget) close() }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-64" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(212,165,116,0.14), transparent 70%)' }} />
        <nav aria-label="Mobile" className="relative border-t border-ink/15">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} onClick={close} className="flex min-h-16 items-baseline justify-between border-b border-ink/15 py-4">
              <span className="font-display italic text-4xl text-ink">{l.label}</span>
              <span aria-hidden="true" className="font-mono text-[10px] tracking-[0.4em] text-ink-meta">0{i + 1}</span>
            </a>
          ))}
        </nav>
      </div>
    </>
  )
}

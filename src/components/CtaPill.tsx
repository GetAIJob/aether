import { useEffect, useState } from 'react'

/** Mobile call to action above the Demo Bar. Without JS it stays a plain "View the pillars" link. */
export default function CtaPill() {
  const [reached, setReached] = useState(false)
  const [atContact, setAtContact] = useState(false)

  useEffect(() => {
    // Huge top margin: #index keeps "intersecting" once passed, even after a jump.
    const passed = new IntersectionObserver(([e]) => setReached(e.isIntersecting), { rootMargin: '100000px 0px -50% 0px' })
    const contact = new IntersectionObserver(([e]) => setAtContact(e.isIntersecting), { rootMargin: '-2px 0px' })
    passed.observe(document.getElementById('index')!)
    contact.observe(document.getElementById('contact')!)
    return () => {
      passed.disconnect()
      contact.disconnect()
    }
  }, [])

  return (
    <nav aria-label="Quick link">
    <a
      id="cta-pill"
      href={reached ? '#contact' : '#index'}
      hidden={atContact}
      className="fixed left-1/2 z-[44] flex min-h-11 -translate-x-1/2 items-center whitespace-nowrap rounded-full border border-amber bg-bg/95 px-6 font-mono text-[10px] tracking-[0.3em] uppercase text-ink md:hidden [&[hidden]]:hidden"
      style={{ bottom: 'calc(max(16px, env(safe-area-inset-bottom)) + 44px)' }}
    >
      {reached ? 'Start a project' : 'View the pillars'}
    </a>
    </nav>
  )
}

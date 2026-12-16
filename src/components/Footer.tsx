const columns = [
  ['Æther · by GrowthSite', 'Premium web design'],
  ['Colophon', 'Set in Fraunces & JetBrains Mono'],
  ['Build', 'React · WebGL · scroll-driven motion'],
  ['© MMXXVI', 'All rights reserved.'],
]

export default function Footer() {
  return (
    <footer id="site-footer" className="relative px-6 md:px-14 pt-20 pb-36 md:pb-20">
      <div aria-hidden="true" className="hairline mb-10" />
      <div className="max-w-[88rem] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 font-mono text-[10px] tracking-[0.4em] uppercase text-ink-meta">
        {columns.map(([k, v], i) => (
          <div key={k} className={i === 3 ? 'md:text-right' : ''}>
            <div className="mb-2 text-ink-body">{k}</div>
            <div>{v}</div>
          </div>
        ))}
      </div>
      <p className="text-center mt-8 font-mono text-xs text-ink-meta">
        Built by{' '}
        <a href="https://risesitelab.com/" target="_blank" rel="noopener" className="inline-block py-2 underline">GrowthSite</a>
      </p>
    </footer>
  )
}

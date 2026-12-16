// Build gate: the page copy must be present in dist/index.html without running JavaScript.
import { readFileSync } from 'node:fs'

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8')
const decode = (s) => s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/ |&nbsp;/g, ' ')
const body = html.slice(html.indexOf('<body'))
const flat = (s) => s.replace(/\s+/g, '').toLowerCase()
const text = decode(body.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' '))

const fails = []
const studies = readFileSync(new URL('../src/data/studies.ts', import.meta.url), 'utf8')
const pillars = [...studies.matchAll(/(?:title|caption): '([^']+)'/g)].map((m) => m[1])
if (pillars.length !== 12) fails.push(`expected 6 pillar titles + 6 captions, found ${pillars.length}`)
const need = [
  ...pillars, 'Æther', 'Captivate your audience. Elevate your brand.', 'Forget standard, boring templates.',
  'Six pillars, one experience.', 'Every concept is considered end-to-end', "let's talk.", 'Start a project', 'Premium homepage concept · MMXXVI',
  'About this build', 'Set in Fraunces', 'Built by', 'GrowthSite portfolio demo',
]
const sections = readFileSync(new URL('../src/data/pillarStudies.ts', import.meta.url), 'utf8')
need.push(...[...sections.matchAll(/^      '([^']{60,})',$/gm)].map((m) => m[1]))
for (const n of ['i', 'ii', 'iii', 'iv', 'v', 'vi']) if (!body.includes(`id="study-${n}"`)) fails.push(`missing section study-${n}`)
// whitespace-insensitive: headings are split across spans and line breaks
for (const s of need) if (!flat(text).includes(flat(s))) fails.push(`missing text: ${s}`)
if ((body.match(/<h1[\s>]/g) || []).length !== 1) fails.push('H1 count != 1')
if (!body.includes('<main id="main"')) fails.push('missing <main id="main">')
if (!html.includes('application/ld+json')) fails.push('missing JSON-LD')
if (/style="[^"]*opacity:\s*0[;"]/.test(body)) fails.push('hidden initial state (opacity:0) in static HTML')
if (/href="#"/.test(body)) fails.push('href="#" in static HTML')
for (const [, id] of body.matchAll(/href="#([^"]+)"/g)) if (!body.includes(`id="${id}"`)) fails.push(`dead fragment link #${id}`)
if (fails.length) {
  console.error('check-prerender FAILED\n  ' + fails.join('\n  '))
  process.exit(1)
}
console.log(`check-prerender: OK (${text.replace(/\s+/g, ' ').length} characters of text without JavaScript)`)

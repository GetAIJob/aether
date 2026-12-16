/** The six pillar sections, in page order. Ids are the targets of the pillar cards. */
export interface PillarStudy {
  numeral: string
  eyebrow: string
  tag: string
  title: [string, string]
  paragraphs: string[]
  facts: [string, string][]
}

export const pillarStudies: PillarStudy[] = [
  {
    numeral: 'I',
    eyebrow: 'Pillar study',
    tag: 'Visual system',
    title: ['High-end', 'aesthetics.'],
    paragraphs: [
      'First impressions happen before a single word is read. Color, contrast, and typography set the emotional temperature of the room—signaling authority, warmth, and restraint from the opening frame.',
      'Æther pairs deep obsidian surfaces with refractive amber highlights and crisp editorial serif type. Every surface is calibrated to feel tactile rather than sterile, turning a browser window into an intentional gallery space.',
      'The result is immediate credibility: a visual presence that commands attention without shouting, giving your brand the quiet confidence of luxury print and physical architecture.',
    ],
    facts: [
      ['Focus', 'Color & typography'],
      ['Approach', 'Warm dark mode + amber accents'],
      ['Typefaces', 'Fraunces & JetBrains Mono'],
      ['Contrast', 'High-legibility vignette framing'],
    ],
  },
  {
    numeral: 'II',
    eyebrow: 'Featured pillar',
    tag: 'Cinematic motion',
    title: ['Cinematic', 'motion.'],
    paragraphs: [
      'Motion is not decoration — it is narrative. The way a page tells your visitor where to look, what to feel, and what to do next. Æther treats every transition as a sentence in that story.',
      'From the first hero reveal to the smallest hover, every animation is tuned for a single quality: confidence. Nothing rushes. Nothing lags. The page breathes with the scroll.',
      'The result reads as genuinely cinematic — not because motion was added, but because nothing arbitrary has been left in. Your brand feels considered, from the opening frame onwards.',
    ],
    facts: [
      ['Focus', 'Motion & interaction'],
      ['Approach', 'Scroll-tied parallax'],
      ['Crafted', 'MMXXVI'],
      ['Performance', 'Pauses when off-screen'],
    ],
  },
  {
    numeral: 'III',
    eyebrow: 'Pillar study',
    tag: 'Interaction',
    title: ['Reactive', 'micro-interactions.'],
    paragraphs: [
      'Static interfaces feel indifferent; responsive ones feel crafted. The smallest details—a magnetic button pull, a subtle hover shift, a tactile click state—confirm that someone cared about every edge of the product.',
      'In Æther, interface elements acknowledge user intent with quiet precision. Cursors, links, and triggers respond fluidly without jarring jumps or distracting gimmicks.',
      'These micro-feedback loops build subconscious trust, making navigation feel effortless and rewarding every moment of exploration.',
    ],
    facts: [
      ['Focus', 'Tactile feedback'],
      ['Approach', 'Hardware-accelerated CSS & GSAP'],
      ['States', 'Hover, focus, active & scroll triggers'],
      ['Accessibility', 'Full reduced-motion fallback'],
    ],
  },
  {
    numeral: 'IV',
    eyebrow: 'Pillar study',
    tag: 'WebGL · parallax',
    title: ['Atmospheric', 'depth.'],
    paragraphs: [
      'Flat pages flatten perception. Introducing light, shadow, and spatial layers creates an environment visitors step inside rather than merely scroll past.',
      'Anchored by a refractive 3D focal object, subtle bloom lighting, and multi-plane parallax, Æther establishes genuine foreground and background separation while keeping semantic HTML sharp and readable above the canvas.',
      'Visitors experience cinema-grade atmosphere while keeping semantic HTML sharp and readable above the canvas—turning passive browsing into an immersive brand memory.',
    ],
    facts: [
      ['Focus', 'Spatial composition'],
      ['Approach', 'React Three Fiber + subtle bloom'],
      ['Rendering', 'Desktop post-processing, mobile-optimized'],
      ['Performance', 'Pauses automatically when off-screen'],
    ],
  },
  {
    numeral: 'V',
    eyebrow: 'Pillar study',
    tag: 'UX architecture',
    title: ['Flawless', 'usability.'],
    paragraphs: [
      'Spectacle means nothing if visitors get lost. True luxury in digital design is removing friction so completely that the structure feels inevitable.',
      'Beneath Æther’s atmospheric visuals sits a disciplined semantic layout: clear section numbering, predictable reading rhythm, scannable metadata, and accessible keyboard and mobile navigation.',
      'Core information stays visible and accessible at every point in the scroll. Whether on a desktop monitor or a phone screen, every path remains obvious and intuitive.',
    ],
    facts: [
      ['Focus', 'Information architecture'],
      ['Approach', 'Semantic HTML over WebGL canvas'],
      ['Mobile', 'Stacked labels + persistent CTA'],
      ['Navigation', 'Clear anchor hierarchy & skip links'],
    ],
  },
  {
    numeral: 'VI',
    eyebrow: 'Pillar study',
    tag: 'Conversion design',
    title: ['Built to', 'convert.'],
    paragraphs: [
      'An unforgettable homepage should still earn its keep. Atmosphere opens the door, but clear positioning and intentional momentum turn admiration into inquiries.',
      'Æther guides attention deliberately from hook to proof to action—pairing confident value statements with frictionless touchpoints that appear right when intent peaks.',
      'Instead of ending in a decorative dead scroll, every section builds the business case for working with you, culminating in an unmistakable invitation to start a conversation.',
    ],
    facts: [
      ['Focus', 'Commercial outcomes'],
      ['Approach', 'Narrative funnel & strategic CTAs'],
      ['Placement', 'Hero, studio proof & closing anchor'],
      ['Goal', 'Qualified inbound leads'],
    ],
  },
]

/**
 * Generates the on-brand SVG banners used by the seeded tuition posts.
 * Run with: node scripts/generate-banners.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs"
import path from "node:path"

const banners = [
  ["hsc-higher-mathematics", "Higher Mathematics", "HSC · Online", "#0F2E25", "#2FA37C"],
  ["physics-foundation", "Physics", "Class 9-10 · Offline", "#10233A", "#3E7CB1"],
  ["python-beginners", "Python", "Beginner · Online", "#16281F", "#4E9F6A"],
  ["ielts-band-seven", "IELTS", "Band 7+ · Online", "#241C36", "#7C5CBF"],
  ["spoken-english", "Spoken English", "All levels · Online", "#2B2216", "#C98A2E"],
  ["organic-chemistry", "Organic Chemistry", "HSC · Offline", "#2A1B1B", "#B4544E"],
  ["medical-biology", "Biology", "Admission · Offline", "#142C22", "#3F8F62"],
  ["fullstack-web", "Web Development", "Beginner · Online", "#101A2E", "#4F6BD8"],
  ["bba-accounting", "Accounting", "University · Online", "#221C14", "#A07A3C"],
  ["acoustic-guitar", "Acoustic Guitar", "All levels · Offline", "#2B1E14", "#C07A3F"],
  ["portrait-drawing", "Portrait Drawing", "Studio · Offline", "#26201C", "#8C7A66"],
  ["spanish-a1", "Spanish A1", "Beginner · Online", "#331B1B", "#D06A4E"],
  ["class-eight-science", "Science", "Class 8 · Offline", "#17302D", "#4C9A9A"],
  ["buet-calculus", "Advanced Calculus", "Admission · Online", "#0F2E25", "#6FBF9B"],
]

const outDir = path.resolve("public", "tuitions")
mkdirSync(outDir, { recursive: true })

function mulberry32(seed) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

banners.forEach(([slug, title, meta, from, to], index) => {
  const random = mulberry32(index * 7919 + 13)
  const dots = Array.from({ length: 34 }, () => {
    const cx = Math.round(random() * 1200)
    const cy = Math.round(random() * 675)
    const r = (random() * 2.4 + 1).toFixed(1)
    const opacity = (random() * 0.35 + 0.12).toFixed(2)
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" opacity="${opacity}" />`
  }).join("\n      ")

  const rings = Array.from({ length: 3 }, (_, ring) => {
    const r = 120 + ring * 74
    const opacity = (0.3 - ring * 0.07).toFixed(2)
    return `<circle cx="1020" cy="150" r="${r}" fill="none" stroke="#ffffff" stroke-opacity="${opacity}" stroke-width="1.4" />`
  }).join("\n      ")

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675" role="img" aria-label="${title} tuition banner">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${from}" />
      <stop offset="100%" stop-color="${to}" />
    </linearGradient>
    <radialGradient id="glow" cx="18%" cy="18%" r="75%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.26" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </radialGradient>
  </defs>

  <rect width="1200" height="675" fill="url(#bg)" />
  <rect width="1200" height="675" fill="url(#glow)" />
  <g>
      ${rings}
  </g>
  <g>
      ${dots}
  </g>
  <path d="M0 520 C 220 440 420 620 660 540 C 880 466 1010 560 1200 500 L1200 675 L0 675 Z" fill="#000000" opacity="0.18" />

  <g font-family="Georgia, 'Times New Roman', serif" fill="#ffffff">
    <text x="84" y="150" font-size="26" letter-spacing="6" opacity="0.72">MENTORLAGBE</text>
    <text x="84" y="330" font-size="86" font-weight="400">${title}</text>
    <text x="84" y="392" font-family="Verdana, Geneva, sans-serif" font-size="24" letter-spacing="3" opacity="0.82">${meta.toUpperCase()}</text>
  </g>
  <g transform="translate(84 470)">
    <rect width="146" height="4" rx="2" fill="#ffffff" opacity="0.55" />
  </g>
</svg>
`

  writeFileSync(path.join(outDir, `${slug}.svg`), svg, "utf8")
})

console.log(`Generated ${banners.length} tuition banners in ${outDir}`)

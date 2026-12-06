// Automated content checks (run with `npm run check:content`).
// Field presence per language is already enforced by the TypeScript `Content`
// type (tsc); this script adds what the type cannot express:
//  - required lists are non-empty and have the same length in every language
//  - no placeholder text (TODO, lorem, xxx) is left in the content
//  - no Latin letters hidden inside Cyrillic words (common copy-paste bug)
//  - every /img, /models, /sounds file referenced in src/ exists in public/
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
let failed = 0
const fail = (msg) => {
  failed++
  console.error('✗ ' + msg)
}
const ok = (msg) => console.log('✓ ' + msg)

// 1. placeholders and mixed scripts in content files
const langs = ['en', 'ru', 'kk']
const cyr = 'А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі'
for (const l of langs) {
  const src = readFileSync(join(root, `src/content/${l}.ts`), 'utf8')
  const placeholders = src.match(/\b(TODO|FIXME|lorem|ipsum|xxx)\b/gi)
  if (placeholders) fail(`${l}: placeholder text found: ${[...new Set(placeholders)].join(', ')}`)
  else ok(`${l}: no placeholder text`)
  const mixed = src.match(new RegExp(`[${cyr}]+[A-Za-z]+[${cyr}]*|[A-Za-z]+[${cyr}]+`, 'g'))
  if (mixed) fail(`${l}: Latin letters inside Cyrillic words: ${[...new Set(mixed)].join(', ')}`)
  else ok(`${l}: no mixed-script words`)
  const empty = src.match(/:\s*''/g)?.length ?? 0
  ok(`${l}: ${empty} intentionally empty string field(s) (e.g. an honor without issuer)`)
}

// 2. same number of entries per list in every language
const count = (src, key) => {
  if (new RegExp(`\\n  ${key}: \\[\\],`).test(src)) return 0
  const m = src.match(new RegExp(`\\n  ${key}: \\[\\n([\\s\\S]*?)\\n  \\],`))
  return m ? (m[1].match(/^    [{'"]/gm) ?? []).length : -1
}
const lists = ['experience', 'projects', 'certificates', 'honors', 'volunteering', 'skills', 'contacts', 'privacy', 'subjects', 'interests', 'plans']
const sources = Object.fromEntries(langs.map((l) => [l, readFileSync(join(root, `src/content/${l}.ts`), 'utf8')]))
for (const key of lists) {
  const n = langs.map((l) => count(sources[l], key))
  if (new Set(n).size !== 1) fail(`list "${key}" has different lengths: ${langs.map((l, i) => `${l}=${n[i]}`).join(' ')}`)
  else if (n[0] <= 0) fail(`list "${key}" is empty (fill it in every language)`)
  else ok(`list "${key}": ${n[0]} item(s) in every language`)
}

for (const l of langs) {
  if (/\n  highSchool: null,/.test(sources[l])) fail(`${l}: highSchool is not filled in (required by the brief)`)
  else ok(`${l}: high school filled in`)
}

// 3. referenced public assets exist
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
const refs = new Set()
for (const file of walk(join(root, 'src'))) {
  if (!/\.(tsx?|css)$/.test(file)) continue
  for (const m of readFileSync(file, 'utf8').matchAll(/['"(](\/(?:img|models|sounds)\/[\w./-]+|\/crt-warp\.png)['")]/g)) refs.add(m[1])
}
for (const r of refs) {
  if (!existsSync(join(root, 'public', r))) fail(`missing asset ${r}`)
}
ok(`${refs.size} referenced assets exist in public/`)

if (failed) {
  console.error(`\n${failed} check(s) failed`)
  process.exit(1)
}
console.log('\nAll content checks passed')

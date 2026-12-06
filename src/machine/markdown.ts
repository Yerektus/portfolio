// The whole site as plain Markdown, for the "Machine" view (AI agents,
// parsers, copy-paste). Built from the same content dictionaries.
import type { Content } from '../content/types'

const join = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(' · ')
const list = (items: string[]) => items.map((t) => `- ${t}`).join('\n')

export function toMarkdown(c: Content): string {
  const h = c.ui.headings
  const out: string[] = []
  const add = (...blocks: (string | false | undefined)[]) => {
    for (const b of blocks) if (b) out.push(b)
  }

  add(`# ${c.person.name}`, `${c.person.title}  \n${c.person.location}  \n${c.person.status}`, c.intro)

  add(`## ${h.about}`, ...c.about, `### ${h.story}`, ...c.story, `### ${h.now}`, list(c.now))
  if (c.plans.length) add(`### ${h.plans}`, list(c.plans))
  if (c.interests.length) add(`### ${h.interests}`, list(c.interests))
  add(`### ${h.approach}`, `> ${c.approach}`)

  add(`## ${h.experience}`)
  for (const e of c.experience) {
    add(
      `### ${e.role} — ${e.org}`,
      `*${join(e.meta, e.period, e.duration)}*`,
      e.summary,
      list(e.did),
      e.highlights && list(e.highlights),
      !!e.skills?.length && `${h.skills}: ${e.skills.join(', ')}`,
    )
  }

  add(`## ${h.projects}`)
  for (const p of c.projects) {
    add(`### ${p.name}`, `*${join(p.role, p.period)}*`, p.summary, list(p.details), `${h.tags}: ${p.tags.join(', ')}`)
  }

  add(
    `## ${h.education}`,
    `### ${c.education.school}`,
    `*${join(c.education.degree, c.education.period)}*`,
    list(c.education.details),
    `${h.activities}: ${c.education.activities}`,
  )
  if (c.highSchool) add(`### ${c.highSchool.name}`, `*${join(h.highSchool, c.highSchool.period)}*`, c.highSchool.text)
  if (c.subjects.length) add(`### ${h.subjects}`, c.subjects.map((s) => `- **${s.name}** — ${s.text}`).join('\n'))

  add(
    `## ${h.achievements}`,
    `### ${h.certificates}`,
    c.certificates.map((x) => `- **${x.name}** (${join(x.by, `${c.ui.labels.issued} ${x.date}`)}) — ${x.text}`).join('\n'),
    `### ${h.honors}`,
    c.honors.map((x) => `- **${x.name}** (${join(x.by, x.date)}) — ${x.text}`).join('\n'),
    `### ${h.volunteering}`,
    c.volunteering.map((v) => `- **${v.role}, ${v.org}** (${join(v.period, v.duration)}) — ${v.text}`).join('\n'),
  )

  add(
    `## ${h.skills}`,
    `### ${h.techStack}`,
    c.skills.map((s) => `- **${s.group}:** ${s.items.join(', ')}`).join('\n'),
    `### ${h.whereUsed}`,
    c.skillsUsed.map((s) => `- **${s.skill}:** ${s.where}`).join('\n'),
  )

  add(
    `## ${h.contact}`,
    c.ui.contactIntro,
    c.contacts.map((x) => `- ${x.label}: <${x.href}>`).join('\n'),
    `### ${h.privacy}`,
    ...c.privacy,
  )

  return out.join('\n\n') + '\n'
}

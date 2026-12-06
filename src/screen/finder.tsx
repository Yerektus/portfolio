// The "disk": portfolio content organised as Finder folders and files.
// Built per language from the content dictionaries (src/content).
import type { ReactNode } from 'react'
import type { Content, Entry, Project } from '../content/types'
import type { IconKind } from './icons'

export type FolderNode = {
  kind: 'folder'
  name: string
  icon: IconKind
  info: [string, string, string]
  children: string[]
}
export type DocNode = {
  kind: 'doc'
  name: string
  icon: IconKind
  body: () => ReactNode
}
export type FsNode = FolderNode | DocNode

const stop = (e: { stopPropagation: () => void }) => e.stopPropagation()

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

/** Organisation logos from LinkedIn, converted to 1-bit (public/img). */
/** `org` is the organisation name; the alt text is built per language with ui.logoAlt(org). */
export const LOGO = {
  terricon: { src: '/img/logo-terricon.png', org: 'Terricon Valley' },
  impact: { src: '/img/logo-impact.png', org: 'Impact Admissions' },
  enactus: { src: '/img/logo-enactus.png', org: 'Enactus Kazakhstan' },
  kbtu: { src: '/img/logo-kbtu.png', org: 'KBTU' },
}
export type Logo = (typeof LOGO)[keyof typeof LOGO]
export const JOB_LOGOS = [LOGO.terricon, LOGO.impact, LOGO.enactus, LOGO.enactus]

/** Title block of a document, with an optional logo on the left. */
function DocHead({ c, logo, title, lines }: { c: Content; logo?: Logo; title: string; lines: string[] }) {
  return (
    <div className="doc-head">
      {logo && (
        <img className="doc-logo" src={logo.src} alt={c.ui.logoAlt(logo.org)} width={48} height={48} draggable={false} />
      )}
      <div>
        <h1>{title}</h1>
        {lines.filter(Boolean).map((l) => (
          <p className="doc-sub" key={l}>
            {l}
          </p>
        ))}
      </div>
    </div>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className="chips">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  )
}

/** Facts on one line, separated by commas (no bullets); " · " inside content becomes a comma too. */
const join = (...parts: (string | undefined)[]) =>
  parts
    .filter(Boolean)
    .map((p) => p!.replaceAll(' · ', ', '))
    .join(', ')

function RecordItem({ title, sub, children }: { title: string; sub: string; children?: ReactNode }) {
  return (
    <article className="record">
      <h2>{title}</h2>
      <p className="doc-sub">{sub}</p>
      {children}
    </article>
  )
}

/* ------------------------------------------------------------------ */
/* Documents                                                           */
/* ------------------------------------------------------------------ */

function JobDoc({ c, e, logo }: { c: Content; e: Entry; logo?: Logo }) {
  const h = c.ui.headings
  return (
    <div className="doc">
      <DocHead c={c} logo={logo} title={e.role} lines={[join(e.org, e.meta), join(e.period, e.duration)]} />
      <hr />
      <p className="lead">{e.summary}</p>
      <h2>{h.whatIDid}</h2>
      <Bullets items={e.did} />
      {e.skills && e.skills.length > 0 && (
        <>
          <h2>{h.skills}</h2>
          <Chips items={e.skills} />
        </>
      )}
      {e.highlights && (
        <>
          <h2>{h.highlights}</h2>
          <Bullets items={e.highlights} />
        </>
      )}
    </div>
  )
}

function ProjectDoc({ c, p, logo }: { c: Content; p: Project; logo?: Logo }) {
  const h = c.ui.headings
  return (
    <div className="doc">
      <DocHead c={c} logo={logo} title={p.name} lines={[p.role ?? '', p.period]} />
      <hr />
      <p className="lead">{p.summary}</p>
      <h2>{h.details}</h2>
      <Bullets items={p.details} />
      <h2>{h.tags}</h2>
      <Chips items={p.tags} />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* The disk                                                            */
/* ------------------------------------------------------------------ */

/** Top-level items; keys 1–6 open them (same ids in every language). */
export const SHORTCUTS = ['about', 'work', 'projects', 'education', 'skills', 'contact']

const cache = new Map<Content, Record<string, FsNode>>()

/** File system for one language. Node ids are the same in every language. */
export function makeFS(c: Content): Record<string, FsNode> {
  const hit = cache.get(c)
  if (hit) return hit
  const { ui } = c
  const h = ui.headings
  const f = ui.files

  const jobs = c.experience.map((e, i) => [`job-${i}`, e, c.jobFileNames[i] ?? e.org] as const)
  const projects = c.projects.map((p, i) => [`project-${i}`, p] as const)
  const eduChildren = [
    'kbtu',
    ...(c.highSchool ? ['high-school'] : []),
    ...(c.subjects.length ? ['subjects'] : []),
    'certificates',
    'honors',
    'volunteering',
  ]

  const fs: Record<string, FsNode> = {
    hd: {
      kind: 'folder',
      name: f.portfolio,
      icon: 'disk',
      info: [ui.items(SHORTCUTS.length), c.person.location, ''],
      children: SHORTCUTS,
    },

    about: {
      kind: 'doc',
      name: f.about,
      icon: 'person',
      body: () => (
        <div className="doc">
          {/* LinkedIn profile photo, Atkinson-dithered to 1 bit */}
          <img
            className="portrait"
            src="/img/portrait.png"
            alt={c.person.name}
            width={220}
            height={272}
            draggable={false}
          />
          <h1>{c.person.name}</h1>
          <p className="doc-sub">{c.person.title}</p>
          <p className="doc-sub">{c.person.location}</p>
          <p className="doc-sub">{join(c.person.status)}</p>
          <hr />
          {c.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <h2 className="clear">{h.now}</h2>
          <Bullets items={c.now} />
          {c.plans.length > 0 && (
            <>
              <h2>{h.plans}</h2>
              <Bullets items={c.plans} />
            </>
          )}
          {c.interests.length > 0 && (
            <>
              <h2>{h.interests}</h2>
              <Bullets items={c.interests} />
            </>
          )}
          <h2>{h.story}</h2>
          {c.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <h2>{h.approach}</h2>
          <p className="quote">{c.approach}</p>
          <p className="doc-hint">{ui.doubleClickHint}</p>
        </div>
      ),
    },

    work: {
      kind: 'folder',
      name: f.work,
      icon: 'folder',
      info: [ui.items(jobs.length), ui.folderInfo.work, ui.folderInfo.workRole],
      children: jobs.map(([id]) => id),
    },
    ...Object.fromEntries(
      jobs.map(([id, e, name], i) => [
        id,
        { kind: 'doc', name, icon: 'doc', body: () => <JobDoc c={c} e={e} logo={JOB_LOGOS[i]} /> } satisfies DocNode,
      ]),
    ),

    projects: {
      kind: 'folder',
      name: f.projects,
      icon: 'folder',
      info: [ui.items(projects.length), ui.folderInfo.projects, ''],
      children: projects.map(([id]) => id),
    },
    ...Object.fromEntries(
      projects.map(([id, p], i) => [
        id,
        {
          kind: 'doc',
          name: p.name,
          icon: 'doc',
          body: () => <ProjectDoc c={c} p={p} logo={i === 0 ? LOGO.terricon : undefined} />,
        } satisfies DocNode,
      ]),
    ),

    education: {
      kind: 'folder',
      name: f.education,
      icon: 'folder',
      info: [ui.items(eduChildren.length), f.kbtu, ui.folderInfo.education],
      children: eduChildren,
    },
    kbtu: {
      kind: 'doc',
      name: f.kbtu,
      icon: 'doc',
      body: () => (
        <div className="doc">
          <DocHead c={c} logo={LOGO.kbtu} title={c.education.school} lines={[c.education.degree, c.education.period]} />
          <hr />
          <Bullets items={c.education.details} />
          <h2>{h.activities}</h2>
          <p>{c.education.activities}</p>
        </div>
      ),
    },
    'high-school': {
      kind: 'doc',
      name: f.highSchool,
      icon: 'doc',
      body: () =>
        c.highSchool && (
          <div className="doc">
            <DocHead c={c} title={c.highSchool.name} lines={[c.highSchool.period]} />
            <hr />
            <p>{c.highSchool.text}</p>
          </div>
        ),
    },
    subjects: {
      kind: 'doc',
      name: f.subjects,
      icon: 'doc',
      body: () => (
        <div className="doc">
          <h1>{h.subjects}</h1>
          <hr />
          {c.subjects.map((s) => (
            <RecordItem key={s.name} title={s.name} sub="">
              <p>{s.text}</p>
            </RecordItem>
          ))}
        </div>
      ),
    },
    certificates: {
      kind: 'doc',
      name: f.certificates,
      icon: 'doc',
      body: () => (
        <div className="doc">
          <h1>{h.certificates}</h1>
          <hr />
          {c.certificates.map((x) => (
            <RecordItem key={x.name} title={x.name} sub={join(x.by, `${ui.labels.issued} ${x.date}`)}>
              <p>{x.text}</p>
              {x.skills.length > 0 && <Chips items={x.skills} />}
            </RecordItem>
          ))}
        </div>
      ),
    },
    honors: {
      kind: 'doc',
      name: f.honors,
      icon: 'doc',
      body: () => (
        <div className="doc">
          <h1>{h.honors}</h1>
          <hr />
          {c.honors.map((x) => (
            <RecordItem key={x.name} title={x.name} sub={join(x.by, x.date)}>
              <p>{x.text}</p>
            </RecordItem>
          ))}
        </div>
      ),
    },
    volunteering: {
      kind: 'doc',
      name: f.volunteering,
      icon: 'doc',
      body: () => (
        <div className="doc">
          <h1>{h.volunteering}</h1>
          <hr />
          {c.volunteering.map((v) => (
            <RecordItem key={v.org} title={`${v.role}, ${v.org}`} sub={join(v.period, v.duration)}>
              <p>{v.text}</p>
            </RecordItem>
          ))}
          <p className="doc-sub">{ui.enactusRolesNote}</p>
        </div>
      ),
    },

    skills: {
      kind: 'doc',
      name: f.skills,
      icon: 'tools',
      body: () => (
        <div className="doc">
          <h1>{h.skills}</h1>
          <hr />
          <h2>{h.techStack}</h2>
          <table className="kv">
            <tbody>
              {c.skills.map((s) => (
                <tr key={s.group}>
                  <th>{s.group}</th>
                  <td>
                    <Chips items={s.items} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <h2>{h.whereUsed}</h2>
          <table className="tbl">
            <tbody>
              {c.skillsUsed.map((s) => (
                <tr key={s.skill}>
                  <td>{s.skill}</td>
                  <td>{s.where}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ),
    },

    contact: {
      kind: 'doc',
      name: f.contact,
      icon: 'mail',
      body: () => (
        <div className="doc">
          <h1>{h.sayHi}</h1>
          <p>{ui.contactIntro}</p>
          <table className="kv">
            <tbody>
              {c.contacts.map((x) => (
                <tr key={x.label}>
                  <th>{x.label}</th>
                  <td>
                    <a href={x.href} target="_blank" rel="noreferrer" onClick={stop}>
                      {x.value}
                    </a>
                  </td>
                </tr>
              ))}
              <tr>
                <th>{ui.labels.location}</th>
                <td>{c.person.location}</td>
              </tr>
              <tr>
                <th>{ui.labels.status}</th>
                <td>{join(c.person.status)}</td>
              </tr>
            </tbody>
          </table>
          <h2>{h.privacy}</h2>
          {c.privacy.map((p) => (
            <p key={p} className="small">
              {p}
            </p>
          ))}
        </div>
      ),
    },
  }
  cache.set(c, fs)
  return fs
}


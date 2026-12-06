// The "disk": portfolio content organised as Finder folders and files.
import type { ReactNode } from 'react'
import { profile, type Entry, type Project } from '../data/profile'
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
const LOGO = {
  terricon: { src: '/img/logo-terricon.png', alt: 'Terricon Valley logo' },
  impact: { src: '/img/logo-impact.png', alt: 'Impact Admissions logo' },
  enactus: { src: '/img/logo-enactus.png', alt: 'Enactus Kazakhstan logo' },
  kbtu: { src: '/img/logo-kbtu.png', alt: 'Kazakh-British Technical University logo' },
}
type Logo = (typeof LOGO)[keyof typeof LOGO]

/** Title block of a document, with an optional logo on the left. */
function DocHead({ logo, title, lines }: { logo?: Logo; title: string; lines: string[] }) {
  return (
    <div className="doc-head">
      {logo && <img className="doc-logo" src={logo.src} alt={logo.alt} width={48} height={48} draggable={false} />}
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

const join = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(' · ')

/* ------------------------------------------------------------------ */
/* Documents                                                           */
/* ------------------------------------------------------------------ */

function JobDoc({ e, logo }: { e: Entry; logo?: Logo }) {
  return (
    <div className="doc">
      <DocHead logo={logo} title={e.role} lines={[join(e.org, e.meta), join(e.period, e.duration)]} />
      <hr />
      <p className="lead">{e.summary}</p>
      <h2>What I did</h2>
      <Bullets items={e.did} />
      {e.skills && e.skills.length > 0 && (
        <>
          <h2>Skills</h2>
          <Chips items={e.skills} />
        </>
      )}
      {e.highlights && (
        <>
          <h2>Highlights</h2>
          <Bullets items={e.highlights} />
        </>
      )}
    </div>
  )
}

function ProjectDoc({ p, logo }: { p: Project; logo?: Logo }) {
  return (
    <div className="doc">
      <DocHead logo={logo} title={p.name} lines={[p.role ?? '', p.period]} />
      <hr />
      <p className="lead">{p.summary}</p>
      <h2>Details</h2>
      <Bullets items={p.details} />
      <h2>Tags</h2>
      <Chips items={p.tags} />
    </div>
  )
}

function Record({ title, sub, children }: { title: string; sub: string; children?: ReactNode }) {
  return (
    <article className="record">
      <h2>{title}</h2>
      <p className="doc-sub">{sub}</p>
      {children}
    </article>
  )
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

// short file names for the icons
const JOB_NAMES = ['Dresscode', 'Impact Admissions', 'Enactus · Head', 'Enactus · Dev']
const JOB_LOGOS = [LOGO.terricon, LOGO.impact, LOGO.enactus, LOGO.enactus]
const PROJECT_LOGOS: Record<string, Logo> = { Dresscode: LOGO.terricon }

const jobs = profile.experience.map((e, i) => [`job-${i}`, e, JOB_NAMES[i] ?? e.org] as const)
const projects = profile.projects.map((p) => [`project-${slug(p.name)}`, p] as const)

/* ------------------------------------------------------------------ */
/* The disk                                                            */
/* ------------------------------------------------------------------ */

export const FS: Record<string, FsNode> = {
  hd: {
    kind: 'folder',
    name: 'Portfolio',
    icon: 'disk',
    info: ['6 items', profile.location, ''],
    children: ['about', 'work', 'projects', 'education', 'skills', 'contact'],
  },

  about: {
    kind: 'doc',
    name: 'About Me',
    icon: 'person',
    body: () => (
      <div className="doc">
        {/* LinkedIn profile photo, Atkinson-dithered to 1 bit */}
        <img
          className="portrait"
          src="/img/portrait.png"
          alt={`Portrait of ${profile.name}`}
          width={220}
          height={272}
          draggable={false}
        />
        <h1>{profile.name}</h1>
        <p className="doc-sub">{profile.title}</p>
        <p className="doc-sub">{profile.location}</p>
        <p className="doc-sub">● {profile.status}</p>
        <hr />
        {profile.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <h2 className="clear">Now</h2>
        <Bullets items={profile.now} />
        <h2>My story</h2>
        {profile.story.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <h2>Approach</h2>
        <p className="quote">{profile.approach}</p>
        <p className="doc-hint">Double-click a folder to see my work.</p>
      </div>
    ),
  },

  work: {
    kind: 'folder',
    name: 'Work',
    icon: 'folder',
    info: [`${jobs.length} items`, 'Oct 2024 — now', 'Full-Stack'],
    children: jobs.map(([id]) => id),
  },
  ...Object.fromEntries(
    jobs.map(([id, e, name], i) => [
      id,
      { kind: 'doc', name, icon: 'doc', body: () => <JobDoc e={e} logo={JOB_LOGOS[i]} /> } satisfies DocNode,
    ]),
  ),

  projects: {
    kind: 'folder',
    name: 'Projects',
    icon: 'folder',
    info: [`${projects.length} items`, '2022 — 2026', 'Research & products'],
    children: projects.map(([id]) => id),
  },
  ...Object.fromEntries(
    projects.map(([id, p]) => [
      id,
      {
        kind: 'doc',
        name: p.name,
        icon: 'doc',
        body: () => <ProjectDoc p={p} logo={PROJECT_LOGOS[p.name]} />,
      } satisfies DocNode,
    ]),
  ),

  education: {
    kind: 'folder',
    name: 'Education',
    icon: 'folder',
    info: ['4 items', 'KBTU', "Computer Science '28"],
    children: ['kbtu', 'certificates', 'honors', 'volunteering'],
  },
  kbtu: {
    kind: 'doc',
    name: 'KBTU',
    icon: 'doc',
    body: () => (
      <div className="doc">
        <DocHead
          logo={LOGO.kbtu}
          title={profile.education.school}
          lines={[profile.education.degree, profile.education.period]}
        />
        <hr />
        <Bullets items={profile.education.details} />
        <h2>Activities and societies</h2>
        <p>{profile.education.activities}</p>
      </div>
    ),
  },
  certificates: {
    kind: 'doc',
    name: 'Certificates',
    icon: 'doc',
    body: () => (
      <div className="doc">
        <h1>Licenses & certifications</h1>
        <hr />
        {profile.certificates.map((c) => (
          <Record key={c.name} title={c.name} sub={join(c.by, `Issued ${c.date}`)}>
            <p>{c.text}</p>
            {c.skills.length > 0 && <Chips items={c.skills} />}
          </Record>
        ))}
      </div>
    ),
  },
  honors: {
    kind: 'doc',
    name: 'Honors',
    icon: 'doc',
    body: () => (
      <div className="doc">
        <h1>Honors & awards</h1>
        <hr />
        {profile.honors.map((h) => (
          <Record key={h.name} title={h.name} sub={join(h.by, h.date)}>
            <p>{h.text}</p>
          </Record>
        ))}
      </div>
    ),
  },
  volunteering: {
    kind: 'doc',
    name: 'Volunteering',
    icon: 'doc',
    body: () => (
      <div className="doc">
        <h1>Volunteering</h1>
        <hr />
        {profile.volunteering.map((v) => (
          <Record key={v.org} title={`${v.role}, ${v.org}`} sub={join(v.period, v.duration)}>
            <p>{v.text}</p>
          </Record>
        ))}
        <p className="doc-sub">My Enactus roles are in the Work folder.</p>
      </div>
    ),
  },

  skills: {
    kind: 'doc',
    name: 'Skills',
    icon: 'tools',
    body: () => (
      <div className="doc">
        <h1>Skills</h1>
        <hr />
        <h2>Tech stack</h2>
        <table className="kv">
          <tbody>
            {profile.skills.map((s) => (
              <tr key={s.group}>
                <th>{s.group}</th>
                <td>
                  <Chips items={s.items} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2>Where I used them</h2>
        <table className="tbl">
          <tbody>
            {profile.skillsUsed.map((s) => (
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
    name: 'Contact',
    icon: 'mail',
    body: () => (
      <div className="doc">
        <h1>Say hi</h1>
        <p>
          I’m open to full-stack roles and interesting products: in Almaty, hybrid or remote. Write to me
          on LinkedIn or take a look at my code on GitHub.
        </p>
        <table className="kv">
          <tbody>
            {profile.contacts.map((c) => (
              <tr key={c.label}>
                <th>{c.label}</th>
                <td>
                  <a href={c.href} target="_blank" rel="noreferrer" onClick={stop}>
                    {c.value}
                  </a>
                </td>
              </tr>
            ))}
            <tr>
              <th>Location</th>
              <td>{profile.location}</td>
            </tr>
            <tr>
              <th>Status</th>
              <td>{profile.status}</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
  },
}

/** Keyboard shortcuts 1–6 open these. */
export const SHORTCUTS = (FS.hd as FolderNode).children

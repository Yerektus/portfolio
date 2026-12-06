// Text version of the site: plain semantic HTML with the same content as the
// 3D Finder. Used on phones, without WebGL, and for screen readers.
import type { ReactNode } from 'react'
import { useContent } from '../i18n'
import { LangSwitch } from '../LangSwitch'
import { JOB_LOGOS, LOGO, type Logo } from '../screen/finder'
import './text.css'

const join = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(' · ')

function Window({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="t-win" id={id} aria-labelledby={`${id}-title`}>
      <h2 className="t-win-title" id={`${id}-title`}>
        <span>{title}</span>
      </h2>
      <div className="t-win-body">{children}</div>
    </section>
  )
}

function Item({
  alt,
  logo,
  title,
  sub,
  children,
}: {
  alt?: string
  logo?: Logo
  title: string
  sub?: string
  children?: ReactNode
}) {
  return (
    <article className="t-item">
      <header className="t-item-head">
        {logo && <img className="t-logo" src={logo.src} alt={alt ?? logo.org} width={44} height={44} loading="lazy" />}
        <div>
          <h3>{title}</h3>
          {sub && <p className="t-sub">{sub}</p>}
        </div>
      </header>
      {children}
    </article>
  )
}

const List = ({ items }: { items: string[] }) => (
  <ul>
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
)

const Chips = ({ items }: { items: string[] }) => (
  <ul className="t-chips">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
)

export function TextSite({ onShow3D }: { onShow3D: () => void }) {
  const c = useContent()
  const h = c.ui.headings

  const nav = [
    ['about', h.about],
    ['education', h.education],
    ['experience', h.experience],
    ['projects', h.projects],
    ['achievements', h.achievements],
    ['skills', h.skills],
    ['contact', h.contact],
  ] as const

  return (
    <div className="t-site">
      <a className="t-skip" href="#content">
        {c.ui.skipToContent}
      </a>

      <header className="t-menubar">
        <span className="t-brand">{c.person.name}</span>
        <div className="t-controls">
          <LangSwitch className="t-lang" />
          <button className="t-btn t-3d" onClick={onShow3D}>
            {c.ui.view3d}
          </button>
        </div>
      </header>

      <nav className="t-nav" aria-label={c.ui.sections}>
        <ul>
          {nav.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <main id="content" className="t-main" tabIndex={-1}>
        <h1 className="t-sr-only">{c.meta.title}</h1>
        <Window id="about" title={h.about}>
          <div className="t-hero">
            <img className="t-portrait" src="/img/portrait.png" alt={c.person.name} width={220} height={272} />
            <div>
              <p className="t-name">{c.person.name}</p>
              <p className="t-sub">{c.person.title}</p>
              <p className="t-sub">{c.person.location}</p>
              <p className="t-sub">● {c.person.status}</p>
              <p className="t-intro">{c.intro}</p>
            </div>
          </div>
          {c.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <h3>{h.now}</h3>
          <List items={c.now} />
          {c.plans.length > 0 && (
            <>
              <h3>{h.plans}</h3>
              <List items={c.plans} />
            </>
          )}
          {c.interests.length > 0 && (
            <>
              <h3>{h.interests}</h3>
              <List items={c.interests} />
            </>
          )}
          <h3>{h.story}</h3>
          {c.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <h3>{h.approach}</h3>
          <blockquote>{c.approach}</blockquote>
        </Window>

        <Window id="education" title={h.education}>
          <Item logo={LOGO.kbtu} alt={c.ui.logoAlt(LOGO.kbtu.org)} title={c.education.school} sub={join(c.education.degree, c.education.period)}>
            <List items={c.education.details} />
            <p>
              <strong>{h.activities}:</strong> {c.education.activities}
            </p>
          </Item>
          {c.highSchool && (
            <Item title={c.highSchool.name} sub={join(h.highSchool, c.highSchool.period)}>
              <p>{c.highSchool.text}</p>
            </Item>
          )}
          {c.subjects.length > 0 && (
            <>
              <h3>{h.subjects}</h3>
              <dl className="t-dl">
                {c.subjects.map((s) => (
                  <div key={s.name}>
                    <dt>{s.name}</dt>
                    <dd>{s.text}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </Window>

        <Window id="experience" title={h.experience}>
          {c.experience.map((e, i) => (
            <Item
              key={e.role + e.org}
              logo={JOB_LOGOS[i]}
              alt={c.ui.logoAlt(JOB_LOGOS[i].org)}
              title={e.role}
              sub={join(e.org, e.meta, e.period, e.duration)}
            >
              <p>{e.summary}</p>
              <List items={e.did} />
              {e.highlights && <List items={e.highlights} />}
              {e.skills && <Chips items={e.skills} />}
            </Item>
          ))}
        </Window>

        <Window id="projects" title={h.projects}>
          {c.projects.map((p) => (
            <Item key={p.name} title={p.name} sub={join(p.role, p.period)}>
              <p>{p.summary}</p>
              <List items={p.details} />
              <Chips items={p.tags} />
            </Item>
          ))}
        </Window>

        <Window id="achievements" title={h.achievements}>
          <h3>{h.certificates}</h3>
          {c.certificates.map((x) => (
            <Item key={x.name} title={x.name} sub={join(x.by, `${c.ui.labels.issued} ${x.date}`)}>
              <p>{x.text}</p>
              {x.skills.length > 0 && <Chips items={x.skills} />}
            </Item>
          ))}
          <h3>{h.honors}</h3>
          {c.honors.map((x) => (
            <Item key={x.name} title={x.name} sub={join(x.by, x.date)}>
              <p>{x.text}</p>
            </Item>
          ))}
          <h3>{h.volunteering}</h3>
          {c.volunteering.map((v) => (
            <Item key={v.org} title={`${v.role}, ${v.org}`} sub={join(v.period, v.duration)}>
              <p>{v.text}</p>
            </Item>
          ))}
        </Window>

        <Window id="skills" title={h.skills}>
          <h3>{h.techStack}</h3>
          <dl className="t-dl">
            {c.skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>
                  <Chips items={s.items} />
                </dd>
              </div>
            ))}
          </dl>
          <h3>{h.whereUsed}</h3>
          <dl className="t-dl">
            {c.skillsUsed.map((s) => (
              <div key={s.skill}>
                <dt>{s.skill}</dt>
                <dd>{s.where}</dd>
              </div>
            ))}
          </dl>
        </Window>

        <Window id="contact" title={h.contact}>
          <p>{c.ui.contactIntro}</p>
          <dl className="t-dl">
            {c.contacts.map((x) => (
              <div key={x.label}>
                <dt>{x.label}</dt>
                <dd>
                  <a href={x.href} target="_blank" rel="noreferrer">
                    {x.value}
                  </a>
                </dd>
              </div>
            ))}
            <div>
              <dt>{c.ui.labels.location}</dt>
              <dd>{c.person.location}</dd>
            </div>
          </dl>
          <h3>{h.privacy}</h3>
          {c.privacy.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Window>
      </main>

      <footer className="t-footer">
        <p>{c.ui.credits}</p>
        <p>© 2026 {c.person.name}</p>
      </footer>
    </div>
  )
}

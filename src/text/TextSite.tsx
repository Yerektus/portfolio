// Main (text) version of the site: dark, editorial layout — large serif
// headings, floating section nav with an active dot, soft colour glows.
// Same content as the 3D Finder; semantic and accessible.
import { useEffect, useState, type ReactNode } from 'react'
import '@fontsource/eb-garamond/400.css'
import '@fontsource/eb-garamond/400-italic.css'
import '@fontsource-variable/inter'
import { useContent } from '../i18n'
import { LangSwitch } from '../LangSwitch'
import './text.css'

const join = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(' • ')

/** Colour logos (public/img); `org` builds the translated alt text. */
const LOGOS = {
  terricon: { src: '/img/logo-terricon-color.png', org: 'Terricon Valley', glow: 'violet' },
  impact: { src: '/img/logo-impact-color.png', org: 'Impact Admissions', glow: 'orange' },
  enactus: { src: '/img/logo-enactus-color.png', org: 'Enactus Kazakhstan', glow: 'yellow' },
  kbtu: { src: '/img/logo-kbtu-color.png', org: 'KBTU', glow: 'blue' },
} as const
type Logo = (typeof LOGOS)[keyof typeof LOGOS]
const JOB_LOGOS: Logo[] = [LOGOS.terricon, LOGOS.impact, LOGOS.enactus, LOGOS.enactus]
const PROJECT_GLOWS = ['violet', 'teal', 'blue', 'orange']

const SECTIONS = ['home', 'about', 'experience', 'projects', 'education', 'achievements', 'skills', 'contact'] as const
type SectionId = (typeof SECTIONS)[number]

/** Which section is in view (for the active dot in the nav). */
function useActiveSection() {
  const [active, setActive] = useState<SectionId>('home')
  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id as SectionId)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

function Section({ id, title, children }: { id: SectionId; title: string; children: ReactNode }) {
  return (
    <section className="t-section" id={id} aria-labelledby={`${id}-title`}>
      <h2 className="t-section-title" id={`${id}-title`}>
        {title}
      </h2>
      {children}
    </section>
  )
}

function Media({ glow, children }: { glow: string; children: ReactNode }) {
  return (
    <div className="t-media">
      <div className={`t-glow t-glow--${glow}`} aria-hidden />
      <div className="t-tile">{children}</div>
    </div>
  )
}

function Entry({
  media,
  title,
  meta,
  children,
}: {
  media: ReactNode
  title: string
  meta: string
  children?: ReactNode
}) {
  return (
    <article className="t-entry">
      {media}
      <div className="t-entry-body">
        <h3>{title}</h3>
        <p className="t-meta">{meta}</p>
        {children}
      </div>
    </article>
  )
}

const List = ({ items }: { items: string[] }) => (
  <ul className="t-list">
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

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
    <path d="M3 9h11M10 4.5 14.5 9 10 13.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export function TextSite() {
  const c = useContent()
  const h = c.ui.headings
  const active = useActiveSection()

  // deep links (#experience…): the browser tries to scroll before React has
  // rendered the sections, so scroll once after the first render
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  const nav: [SectionId, string][] = [
    ['home', h.home],
    ['about', h.about],
    ['experience', h.experience],
    ['projects', h.projects],
    ['education', h.education],
    ['achievements', h.achievementsShort],
    ['skills', h.skills],
    ['contact', h.contact],
  ]

  return (
    <div className="t-site">
      <a className="t-skip" href="#content">
        {c.ui.skipToContent}
      </a>

      <nav className="t-nav" aria-label={c.ui.sections}>
        <ul>
          {nav.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="t-lang-wrap">
        <LangSwitch className="t-lang" />
      </div>

      <main id="content" className="t-main" tabIndex={-1}>
        <h1 className="t-sr-only">{c.meta.title}</h1>

        {/* hero */}
        <section className="t-hero" id="home" aria-label={h.home}>
          <div className="t-hero-media">
            <div className="t-glow t-glow--green t-glow--big" aria-hidden />
            <img className="t-portrait" src="/img/portrait.jpg" alt={c.person.name} width={440} height={544} />
          </div>
          <p className="t-hero-name">{c.person.name}</p>
          <p className="t-hero-lead">{c.intro}</p>
          <p className="t-status">
            <span className="t-dot" aria-hidden /> {c.person.status}
          </p>
        </section>

        <Section id="about" title={h.about}>
          <div className="t-two">
            <div>
              {c.about.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <h3 className="t-sub-title">{h.story}</h3>
              {c.story.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div>
              <div className="t-card">
                <h3 className="t-sub-title">{h.now}</h3>
                <List items={c.now} />
              </div>
              {c.plans.length > 0 && (
                <div className="t-card">
                  <h3 className="t-sub-title">{h.plans}</h3>
                  <List items={c.plans} />
                </div>
              )}
              {c.interests.length > 0 && (
                <div className="t-card">
                  <h3 className="t-sub-title">{h.interests}</h3>
                  <List items={c.interests} />
                </div>
              )}
              <blockquote className="t-quote">{c.approach}</blockquote>
            </div>
          </div>
        </Section>

        <Section id="experience" title={h.experience}>
          {c.experience.map((e, i) => (
            <Entry
              key={e.role + e.org}
              media={
                <Media glow={JOB_LOGOS[i].glow}>
                  <img src={JOB_LOGOS[i].src} alt={c.ui.logoAlt(JOB_LOGOS[i].org)} width={112} height={112} loading="lazy" />
                </Media>
              }
              title={e.role}
              meta={join(e.org, e.meta, e.period, e.duration)}
            >
              <p>{e.summary}</p>
              <List items={e.did} />
              {e.highlights && <List items={e.highlights} />}
              {e.skills && <Chips items={e.skills} />}
            </Entry>
          ))}
        </Section>

        <Section id="projects" title={h.projects}>
          {c.projects.map((p, i) => (
            <Entry
              key={p.name}
              media={
                <Media glow={PROJECT_GLOWS[i % PROJECT_GLOWS.length]}>
                  <span className="t-initial" aria-hidden>
                    {p.name[0]}
                  </span>
                </Media>
              }
              title={p.name}
              meta={join(p.role, p.period)}
            >
              <p>{p.summary}</p>
              <List items={p.details} />
              <Chips items={p.tags} />
            </Entry>
          ))}
        </Section>

        <Section id="education" title={h.education}>
          <Entry
            media={
              <Media glow={LOGOS.kbtu.glow}>
                <img src={LOGOS.kbtu.src} alt={c.ui.logoAlt(LOGOS.kbtu.org)} width={112} height={112} loading="lazy" />
              </Media>
            }
            title={c.education.school}
            meta={join(c.education.degree, c.education.period)}
          >
            <List items={c.education.details} />
            <p>
              <span className="t-label">{h.activities}:</span> {c.education.activities}
            </p>
          </Entry>
          {c.highSchool && (
            <Entry
              media={
                <Media glow="teal">
                  <span className="t-initial" aria-hidden>
                    {c.highSchool.name[0]}
                  </span>
                </Media>
              }
              title={c.highSchool.name}
              meta={join(h.highSchool, c.highSchool.period)}
            >
              <p>{c.highSchool.text}</p>
            </Entry>
          )}
          {c.subjects.length > 0 && (
            <>
              <h3 className="t-sub-title t-center">{h.subjects}</h3>
              <div className="t-grid">
                {c.subjects.map((s) => (
                  <div className="t-card" key={s.name}>
                    <h4>{s.name}</h4>
                    <p>{s.text}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </Section>

        <Section id="achievements" title={h.achievements}>
          <h3 className="t-sub-title t-center">{h.certificates}</h3>
          <div className="t-grid">
            {c.certificates.map((x) => (
              <div className="t-card" key={x.name}>
                <h4>{x.name}</h4>
                <p className="t-meta">{join(x.by, `${c.ui.labels.issued} ${x.date}`)}</p>
                <p>{x.text}</p>
                {x.skills.length > 0 && <Chips items={x.skills} />}
              </div>
            ))}
          </div>
          <h3 className="t-sub-title t-center">{h.honors}</h3>
          <div className="t-grid">
            {c.honors.map((x) => (
              <div className="t-card" key={x.name}>
                <h4>{x.name}</h4>
                <p className="t-meta">{join(x.by, x.date)}</p>
                <p>{x.text}</p>
              </div>
            ))}
          </div>
          <h3 className="t-sub-title t-center">{h.volunteering}</h3>
          <div className="t-grid">
            {c.volunteering.map((v) => (
              <div className="t-card" key={v.org}>
                <h4>
                  {v.role}, {v.org}
                </h4>
                <p className="t-meta">{join(v.period, v.duration)}</p>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="skills" title={h.skills}>
          <div className="t-two">
            <div>
              <h3 className="t-sub-title">{h.techStack}</h3>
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
            </div>
            <div>
              <h3 className="t-sub-title">{h.whereUsed}</h3>
              <dl className="t-dl">
                {c.skillsUsed.map((s) => (
                  <div key={s.skill}>
                    <dt>{s.skill}</dt>
                    <dd className="t-muted">{s.where}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Section>

        <Section id="contact" title={h.contact}>
          <p className="t-contact-lead">{c.ui.contactIntro}</p>
          <div className="t-buttons">
            {c.contacts.map((x, i) => (
              <a
                key={x.label}
                className={i === 0 ? 't-button' : 't-button t-button--ghost'}
                href={x.href}
                target="_blank"
                rel="noreferrer"
              >
                {x.label} <Arrow />
              </a>
            ))}
          </div>
          <div className="t-privacy">
            <h3 className="t-sub-title">{h.privacy}</h3>
            {c.privacy.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>
      </main>

      <footer className="t-footer">
        <div className="t-glow t-glow--horizon" aria-hidden />
        <p>© 2026 {c.person.name}</p>
        <p className="t-credits">{c.ui.credits}</p>
      </footer>
    </div>
  )
}

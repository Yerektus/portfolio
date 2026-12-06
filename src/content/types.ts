// Shape of the site content. en.ts, ru.ts and kk.ts must all provide every
// field, so TypeScript catches a missing translation at build time.

export type Entry = {
  role: string
  org: string
  period: string
  duration?: string
  meta?: string
  summary: string
  did: string[]
  skills?: string[]
  highlights?: string[]
}

export type Project = {
  name: string
  period: string
  role?: string
  summary: string
  details: string[]
  tags: string[]
}

export type Subject = { name: string; text: string }

export type Content = {
  meta: { title: string; description: string }

  /** Interface strings (buttons, labels, headings). */
  ui: {
    back: string
    sound: string
    soundOn: string
    soundOff: string
    loading: string
    language: string
    textVersion: string
    view3d: string
    /** Human / Machine switch: the normal site or plain Markdown for AI agents and parsers. */
    audience: { label: string; human: string; machine: string; copy: string; copied: string }
    skipToContent: string
    sections: string
    welcome: string
    startingUp: string
    close: (name: string) => string
    openComputer: string
    logoAlt: (org: string) => string
    items: (n: number) => string
    present: string
    doubleClickHint: string
    headings: {
      home: string
      now: string
      story: string
      approach: string
      interests: string
      plans: string
      whatIDid: string
      skills: string
      highlights: string
      details: string
      tags: string
      certificates: string
      honors: string
      volunteering: string
      techStack: string
      whereUsed: string
      sayHi: string
      activities: string
      education: string
      highSchool: string
      subjects: string
      experience: string
      projects: string
      achievements: string
      achievementsShort: string
      contact: string
      privacy: string
      about: string
    }
    labels: { location: string; status: string; issued: string }
    files: {
      portfolio: string
      about: string
      work: string
      projects: string
      education: string
      skills: string
      contact: string
      kbtu: string
      highSchool: string
      subjects: string
      certificates: string
      honors: string
      volunteering: string
      plans: string
    }
    folderInfo: { work: string; workRole: string; projects: string; education: string }
    enactusRolesNote: string
    contactIntro: string
    credits: string
  }

  person: { name: string; title: string; location: string; status: string }
  intro: string
  about: string[]
  story: string[]
  approach: string
  now: string[]
  interests: string[]
  plans: string[]

  experience: Entry[]
  /** Short file names shown under the icons in the Work folder. */
  jobFileNames: string[]
  projects: Project[]

  education: {
    school: string
    degree: string
    period: string
    activities: string
    details: string[]
  }
  highSchool: { name: string; period: string; text: string } | null
  subjects: Subject[]

  certificates: { name: string; by: string; date: string; text: string; skills: string[] }[]
  honors: { name: string; by: string; date: string; text: string }[]
  volunteering: { role: string; org: string; period: string; duration?: string; text: string }[]

  skills: { group: string; items: string[] }[]
  skillsUsed: { skill: string; where: string }[]

  contacts: { label: string; value: string; href: string }[]
  privacy: string[]
}

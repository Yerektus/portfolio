// All text shown on the computer screen lives here.
// Sources: LinkedIn profile (linkedin.com/in/yerdos-yerentalov-20875b370), the
// LinkedIn post about the patent MVP, and the Enactus Winter Camp certificate.
// To add more contacts (email, Telegram…), append to `contacts` below.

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

export const profile = {
  name: 'Yerdos Yerentalov',
  title: 'Full-Stack Web Developer',
  location: 'Almaty, Kazakhstan',
  status: 'Open to work · Almaty · Hybrid / Remote',

  about: [
    'I am a Full-Stack Developer focused on developing scalable and high-quality web applications.',
    'As the Head of Development at Enactus, I lead the technical community, organize mentoring and onboarding processes, and contribute to real-world projects with social impact, including participation in national social entrepreneurship competitions.',
  ],
  // from my LinkedIn post (translated from Russian)
  story: [
    "I'm an aspiring entrepreneur, and my goal is to build products that make people's lives easier.",
    'For a long time I made the classic developer mistake: I believed that good architecture and clean code were enough to succeed.',
    'Early in 2026 I shut down my latest project, a service for writing patents, at the MVP stage. It was painful, but it taught me an important lesson: users don’t care about code, they care about value.',
    'After talking to experienced entrepreneurs I completely rethought my approach. Now I don’t start a product by writing code. I start by talking to potential customers and studying their pain points.',
  ],
  approach:
    'Users care about value, not code. I start a product by talking to the people who will use it and understanding their pain, then build.',
  now: [
    'Studying Computer Science at Kazakh-British Technical University (until May 2028).',
    'Head of Development at Enactus Kazakhstan.',
    'Open to full-stack roles in Almaty, hybrid or remote.',
  ],

  experience: [
    {
      role: 'Founder',
      org: 'Dresscode · Terricon Valley',
      period: 'Feb 2026 — Apr 2026',
      duration: '3 mos',
      meta: 'Full-time · Accelerator program',
      summary:
        'Founded Dresscode and took it through the Terricon Valley accelerator program: an AI stylist that simplifies personal style discovery.',
      did: [
        'Developed an AI stylist that helps people discover their personal style.',
        'Combined the founder role with product management and full-stack development.',
        'Completed the accelerator and received the Terricon Valley Accelerator certificate of completion.',
      ],
      skills: ['Founder', 'Product Management', 'Full-Stack Development'],
    },
    {
      role: 'Full Stack Developer',
      org: 'Impact Admissions',
      period: 'Nov 2025 — Feb 2026',
      duration: '4 mos',
      meta: 'Full-time · Hybrid',
      summary:
        'Full-stack developer working across the backend and frontend layers of the product with NestJS and React.',
      did: [
        'Developed and maintained backend services.',
        'Designed and integrated APIs.',
        'Fixed bugs and optimized performance.',
        'Scaled the application to support growing workloads.',
        'Improved code quality, system stability and the overall reliability of the product through continuous enhancements.',
      ],
      skills: ['NestJS', 'React', 'Full-Stack Development'],
    },
    {
      role: 'Head of Development',
      org: 'Enactus Kazakhstan',
      period: 'Aug 2025 — Present',
      meta: 'Volunteer · Education',
      summary:
        'Leading the development of the technical community at Enactus Kazakhstan and the work on projects with social impact.',
      did: [
        'Organize onboarding for new members of the technical community.',
        'Run mentoring and knowledge-sharing processes.',
        'Engage participants in real projects with social impact.',
        'Contribute to projects that take part in national social entrepreneurship competitions.',
      ],
      skills: ['Mentoring', 'Product Development', 'Full-Stack Development'],
      highlights: [
        'Grew from Software Developer to Head of Development (Aug 2025).',
        'Enactus Kazakhstan Acceleration Winter Camp 2026: certificate of participation.',
      ],
    },
    {
      role: 'Software Developer',
      org: 'Enactus Kazakhstan',
      period: 'Oct 2024 — Aug 2025',
      duration: '11 mos',
      meta: 'Volunteer · Education',
      summary: 'Joined Enactus in my first year at KBTU as a software developer.',
      did: ['Contributed to the development of digital solutions for social entrepreneurship projects.'],
      highlights: ['Enactus Kazakhstan National Expo 2025: certificate (Apr 2025).'],
    },
  ] satisfies Entry[],

  projects: [
    {
      name: 'Dresscode',
      period: 'Feb 2026 — Apr 2026',
      role: 'Founder',
      summary: 'An AI stylist that simplifies personal style discovery.',
      details: [
        'Built during the Terricon Valley accelerator program.',
        'I combined product management and full-stack development.',
        'Finished with the Terricon Valley Accelerator certificate of completion.',
      ],
      tags: ['AI', 'Product', 'Full-Stack'],
    },
    {
      name: 'Patent Service',
      period: 'Closed in early 2026',
      role: 'Founder',
      summary: 'A service for writing patents.',
      details: [
        'Reached the MVP stage, then I shut it down.',
        'The lesson: users don’t care about code, they care about value.',
        'It changed how I work: every product now starts with conversations with potential customers.',
      ],
      tags: ['MVP', 'Lessons learned'],
    },
    {
      name: 'RoadVisionAI',
      period: 'Oct 2023 — Mar 2024',
      role: 'Research project',
      summary: 'Monitoring and analyzing road surface conditions on a map using ML methods.',
      details: [
        'Applied machine learning (TensorFlow) to assess the condition of road surfaces.',
        'Showed the results on a map.',
      ],
      tags: ['TensorFlow', 'ML', 'Maps'],
    },
    {
      name: 'Prometheus',
      period: 'Oct 2022 — Mar 2023',
      role: 'Research project',
      summary: 'A system for managing IoT sensors for gas leak and fire alarm notifications.',
      details: [
        'Built on Arduino.',
        'Manages IoT sensors and sends notifications about gas leaks and fire alarms.',
      ],
      tags: ['Arduino', 'IoT'],
    },
  ] satisfies Project[],

  education: {
    school: 'Kazakh-British Technical University',
    degree: "Bachelor's degree, Computer Science",
    period: 'Sep 2024 — May 2028',
    activities: 'Enactus KBTU, Volunteering',
    details: [
      'Studying Computer Science, graduating in May 2028.',
      'Member of Enactus KBTU.',
      'Volunteer at Zhyly Zhurek KBTU.',
    ],
  },

  certificates: [
    {
      name: 'Terricon Valley Accelerator',
      by: 'Terricon Valley',
      date: 'Apr 2026',
      text: 'Certificate of completion of the accelerator program where I built Dresscode.',
      skills: ['Full-Stack Development', 'Product Management', 'Founder'],
    },
    {
      name: 'Enactus Kazakhstan Acceleration Winter Camp 2026',
      by: 'Enactus Kazakhstan',
      date: 'Jan 2026',
      text: 'Certificate of participation: Winter Business Acceleration Program in Leadership and Entrepreneurship Development, 72 academic hours, 11–16 January 2026, Almaty Region.',
      skills: [] as string[],
    },
  ],

  honors: [
    { name: 'Almaty Marathon 2025', by: '', date: 'Sep 2025', text: 'Certificate.' },
    {
      name: 'Freshmen Orientation Week',
      by: 'Kazakh-British Technical University',
      date: 'Aug 2025',
      text: 'Certificate.',
    },
    {
      name: 'Enactus Kazakhstan National Expo 2025',
      by: 'Enactus Kazakhstan',
      date: 'Apr 2025',
      text: 'Certificate from the national expo of Enactus Kazakhstan.',
    },
  ],

  volunteering: [
    {
      role: 'Volunteer',
      org: 'Zhyly Zhurek KBTU',
      period: 'Sep 2025 — Feb 2026',
      duration: '6 mos',
      text: 'Helped coordinate and organize events.',
    },
    {
      role: 'Volunteer',
      org: 'Younglife',
      period: 'Jun 2025',
      duration: '1 mo',
      text: 'Volunteered with children. I became a real friend to the kids and sincerely shared their joy.',
    },
  ],

  skills: [
    { group: 'Languages', items: ['TypeScript', 'Go'] },
    { group: 'Frontend', items: ['React', 'Next.js'] },
    { group: 'Backend', items: ['Node.js', 'NestJS', 'PostgreSQL'] },
    { group: 'DevOps', items: ['Docker'] },
    { group: 'ML / IoT', items: ['TensorFlow', 'Arduino'] },
    { group: 'Product', items: ['Product Management', 'Product Development', 'Mentoring'] },
  ],

  // where each skill was used (LinkedIn skill endorsements / associations)
  skillsUsed: [
    { skill: 'Full-Stack Development', where: 'Impact Admissions · Terricon Valley · Enactus' },
    { skill: 'Front-End Development', where: 'React, Next.js' },
    { skill: 'Back-End Web Development', where: 'Node.js, NestJS, PostgreSQL' },
    { skill: 'Product Management', where: 'Dresscode · Terricon Valley Accelerator' },
    { skill: 'Product Development', where: 'Enactus · Head of Development' },
    { skill: 'Founder', where: 'Dresscode' },
    { skill: 'Mentoring', where: 'Enactus · Head of Development' },
    { skill: 'TensorFlow', where: 'RoadVisionAI' },
    { skill: 'Arduino', where: 'Prometheus' },
  ],

  contacts: [
    {
      label: 'LinkedIn',
      value: 'in/yerdos-yerentalov',
      href: 'https://www.linkedin.com/in/yerdos-yerentalov-20875b370/',
    },
    {
      label: 'GitHub',
      value: 'github.com/Yerektus',
      href: 'https://github.com/Yerektus',
    },
  ],
}

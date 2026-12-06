// Қазақша нұсқа. Дереккөздер: LinkedIn профилі, патент сервисінің MVP туралы
// LinkedIn жазбам, Enactus Winter Camp сертификаты.
import type { Content } from './types'

export const kk: Content = {
  meta: {
    title: 'Ердос Еренталов — Full-Stack веб-әзірлеуші',
    description:
      'Ердос Еренталовтың жеке сайты: full-stack веб-әзірлеуші, Алматыдағы ҚБТУ-дың «Информатика» бағытының студенті.',
  },

  ui: {
    back: 'Артқа',
    soundOn: 'Дыбыс қосулы',
    soundOff: 'Дыбыс өшірулі',
    loading: 'Жүктелуде',
    language: 'Тіл',
    textVersion: 'Мәтіндік нұсқа',
    view3d: '3D нұсқа',
    skipToContent: 'Мазмұнға өту',
    sections: 'Бөлімдер',
    welcome: 'Портфолиоыма қош келдіңіз',
    items: (n) => `${n} элемент`,
    present: 'Қазір',
    doubleClickHint: 'Жұмыстарымды көру үшін папканы екі рет басыңыз.',
    headings: {
      now: 'Қазір',
      story: 'Менің тарихым',
      approach: 'Тәсілім',
      interests: 'Қызығушылықтар',
      plans: 'Жоспарлар',
      whatIDid: 'Не істедім',
      skills: 'Дағдылар',
      highlights: 'Жетістіктер',
      details: 'Толығырақ',
      tags: 'Тегтер',
      certificates: 'Сертификаттар',
      honors: 'Марапаттар',
      volunteering: 'Волонтерлік',
      techStack: 'Технологиялар',
      whereUsed: 'Қай жерде қолдандым',
      sayHi: 'Маған жазыңыз',
      activities: 'Белсенділік және қауымдастықтар',
      education: 'Білім',
      highSchool: 'Мектеп',
      subjects: 'Өткен пәндер',
      experience: 'Тәжірибе',
      projects: 'Жобалар',
      achievements: 'Жетістіктер мен белсенділік',
      contact: 'Байланыс',
      privacy: 'Құпиялылық',
      about: 'Мен туралы',
    },
    labels: { location: 'Қала', status: 'Мәртебе', issued: 'Берілген' },
    files: {
      portfolio: 'Портфолио',
      about: 'Мен туралы',
      work: 'Жұмыс',
      projects: 'Жобалар',
      education: 'Білім',
      skills: 'Дағдылар',
      contact: 'Байланыс',
      kbtu: 'ҚБТУ',
      highSchool: 'Мектеп',
      subjects: 'Пәндер',
      certificates: 'Сертификаттар',
      honors: 'Марапаттар',
      volunteering: 'Волонтерлік',
      plans: 'Жоспарлар',
    },
    folderInfo: { work: 'Қаз 2024 — қазір', projects: '2022 — 2026', education: 'Информатика' },
    enactusRolesNote: 'Enactus-тағы рөлдерім «Жұмыс» папкасында.',
    contactIntro:
      'Full-stack вакансияларға және қызықты өнімдерге ашықпын: Алматыда, гибрид немесе қашықтан. LinkedIn арқылы жазыңыз немесе GitHub-тағы кодымды қараңыз.',
    credits:
      '«Apple II Computer» 3D моделі — dark_igorek (CC BY 4.0) · «Metal Office Desk» — Ulan Cabanilla, Poly Haven (CC0) · Дыбыстар: Freesound және Kenney (CC0) · Қаріп: ChicagoFLF (қоғамдық игілік).',
  },

  person: {
    name: 'Ердос Еренталов',
    title: 'Full-Stack веб-әзірлеуші',
    location: 'Алматы, Қазақстан',
    status: 'Жұмысқа ашықпын · Алматы · Гибрид / қашықтан',
  },
  intro:
    'Сәлем, мен Ердоспын — full-stack веб-әзірлеушімін әрі Алматыдағы ҚБТУ-да «Информатика» бағытында оқимын. TypeScript, React және NestJS арқылы веб-өнімдер жасаймын, Enactus Kazakhstan-да техникалық командаға жетекшілік етемін.',
  about: [
    'Мен масштабталатын әрі сапалы веб-қосымшалар әзірлеуге бағытталған full-stack әзірлеушімін.',
    'Enactus-тағы Head of Development ретінде техникалық командаға жетекшілік етемін, тәлімгерлік пен онбордингті ұйымдастырамын және әлеуметтік әсері бар нақты жобаларға, соның ішінде әлеуметтік кәсіпкерлік бойынша ұлттық байқауларға қатысамын.',
  ],
  story: [
    'Мен жаңадан бастаған кәсіпкермін, мақсатым — адамдардың өмірін жеңілдететін өнімдер жасау.',
    'Ұзақ уақыт бойы әзірлеушілердің классикалық қатесін жасадым: жақсы архитектура мен таза код табысқа жеткілікті деп ойладым.',
    '2026 жылдың басында кезекті жобамды — патент жазуға арналған сервисті MVP кезеңінде жаптым. Бұл ауыр болды, бірақ маңызды сабақ берді: пайдаланушыларға код емес, құндылық маңызды.',
    'Тәжірибелі кәсіпкерлермен сөйлескеннен кейін тәсілімді толықтай қайта қарадым. Енді өнімді код жазудан емес, әлеуетті клиенттермен сөйлесуден және олардың қиындықтарын зерттеуден бастаймын.',
  ],
  approach:
    'Пайдаланушыларға код емес, құндылық маңызды. Өнімді алдымен оны қолданатын адамдармен сөйлесіп, олардың мәселесін түсінуден бастаймын, содан кейін ғана әзірлеймін.',
  now: [
    'Қазақстан-Британ техникалық университетінде «Информатика» бағыты бойынша оқимын (2028 жылдың мамырына дейін).',
    'Enactus Kazakhstan-да Head of Development.',
    'Алматыда гибрид немесе қашықтан форматтағы full-stack вакансияларға ашықпын.',
  ],
  interests: [],
  plans: [],

  experience: [
    {
      role: 'Негізін қалаушы',
      org: 'Dresscode · Terricon Valley',
      period: 'Ақп 2026 — Сәу 2026',
      duration: '3 ай',
      meta: 'Толық жұмыс күні · Акселерациялық бағдарлама',
      summary:
        'Dresscode жобасын құрып, онымен Terricon Valley акселерациялық бағдарламасынан өттім. Dresscode — жеке стильді табуға көмектесетін ЖИ-стилист.',
      did: [
        'Адамдарға өз стилін табуға көмектесетін ЖИ-стилист әзірледім.',
        'Негізін қалаушы рөлін өнім менеджменті және full-stack әзірлеумен ұштастырдым.',
        'Акселераторды аяқтап, Terricon Valley Accelerator бітіру сертификатын алдым.',
      ],
      skills: ['Негізін қалаушы', 'Өнім менеджменті', 'Full-stack әзірлеу'],
    },
    {
      role: 'Full-stack әзірлеуші',
      org: 'Impact Admissions',
      period: 'Қар 2025 — Ақп 2026',
      duration: '4 ай',
      meta: 'Толық жұмыс күні · Гибрид',
      summary: 'Full-stack әзірлеуші: NestJS және React арқылы өнімнің бэкенді мен фронтендімен жұмыс істедім.',
      did: [
        'Бэкенд сервистерін әзірлеп, қолдап отырдым.',
        'API-лерді жобалап, интеграцияладым.',
        'Қателерді түзетіп, өнімділікті оңтайландырдым.',
        'Қосымшаны өсіп келе жатқан жүктемеге сай масштабтадым.',
        'Үздіксіз жетілдірулер арқылы код сапасын, жүйенің тұрақтылығын және өнімнің жалпы сенімділігін арттырдым.',
      ],
      skills: ['NestJS', 'React', 'Full-stack әзірлеу'],
    },
    {
      role: 'Head of Development',
      org: 'Enactus Kazakhstan',
      period: 'Там 2025 — қазір',
      meta: 'Волонтерлік · Білім',
      summary:
        'Enactus Kazakhstan-ның техникалық командасын дамытуға және әлеуметтік әсері бар жобалардағы жұмысқа жетекшілік етемін.',
      did: [
        'Техникалық командаға жаңа қатысушылардың онбордингін ұйымдастырамын.',
        'Тәлімгерлік пен білім алмасуды жүргіземін.',
        'Қатысушыларды әлеуметтік әсері бар нақты жобаларға тартамын.',
        'Әлеуметтік кәсіпкерлік бойынша ұлттық байқауларға қатысатын жобаларға үлес қосамын.',
      ],
      skills: ['Тәлімгерлік', 'Өнімді әзірлеу', 'Full-stack әзірлеу'],
      highlights: [
        'Software Developer-ден Head of Development-ке дейін өстім (2025 жылғы тамыз).',
        'Enactus Kazakhstan Acceleration Winter Camp 2026: қатысушы сертификаты.',
      ],
    },
    {
      role: 'Software Developer',
      org: 'Enactus Kazakhstan',
      period: 'Қаз 2024 — Там 2025',
      duration: '11 ай',
      meta: 'Волонтерлік · Білім',
      summary: 'Enactus-қа ҚБТУ-дағы бірінші курста әзірлеуші ретінде қосылдым.',
      did: ['Әлеуметтік кәсіпкерлік жобаларына арналған цифрлық шешімдерді әзірлеуге қатыстым.'],
      highlights: ['Enactus Kazakhstan National Expo 2025: сертификат (2025 жылғы сәуір).'],
    },
  ],
  jobFileNames: ['Dresscode', 'Impact Admissions', 'Enactus · Head', 'Enactus · Dev'],

  projects: [
    {
      name: 'Dresscode',
      period: 'Ақп 2026 — Сәу 2026',
      role: 'Негізін қалаушы',
      summary: 'Жеке стильді табуға көмектесетін ЖИ-стилист.',
      details: [
        'Terricon Valley акселерациялық бағдарламасы кезінде жасалды.',
        'Өнім менеджменті мен full-stack әзірлеуді ұштастырдым.',
        'Нәтижесі — Terricon Valley Accelerator бітіру сертификаты.',
      ],
      tags: ['ЖИ', 'Өнім', 'Full-stack'],
    },
    {
      name: 'Патент сервисі',
      period: '2026 жылдың басында жабылды',
      role: 'Негізін қалаушы',
      summary: 'Патент жазуға арналған сервис.',
      details: [
        'MVP кезеңіне жетті, содан кейін мен оны жаптым.',
        'Сабақ: пайдаланушыларға код емес, құндылық маңызды.',
        'Бұл жұмыс тәсілімді өзгертті: енді әр өнім әлеуетті клиенттермен сөйлесуден басталады.',
      ],
      tags: ['MVP', 'Сабақтар'],
    },
    {
      name: 'RoadVisionAI',
      period: 'Қаз 2023 — Нау 2024',
      role: 'Зерттеу жобасы',
      summary: 'Машиналық оқыту әдістерімен жол жамылғысының күйін картада бақылау және талдау.',
      details: [
        'Жол жамылғысының күйін бағалау үшін машиналық оқытуды (TensorFlow) қолдандым.',
        'Нәтижелерді картаға шығардым.',
      ],
      tags: ['TensorFlow', 'ML', 'Карталар'],
    },
    {
      name: 'Prometheus',
      period: 'Қаз 2022 — Нау 2023',
      role: 'Зерттеу жобасы',
      summary: 'Газ ағуы және өрт туралы хабарлау үшін IoT-датчиктерді басқару жүйесі.',
      details: [
        'Arduino негізінде жасалған.',
        'IoT-датчиктерді басқарады және газ ағуы мен өрт туралы хабарлама жібереді.',
      ],
      tags: ['Arduino', 'IoT'],
    },
  ],

  education: {
    school: 'Қазақстан-Британ техникалық университеті (ҚБТУ)',
    degree: 'Бакалавриат, информатика (Computer Science)',
    period: 'Қыр 2024 — Мам 2028',
    activities: 'Enactus KBTU, волонтерлік',
    details: [
      '«Информатика» бағыты бойынша оқимын, бітіру — 2028 жылдың мамыры.',
      'Enactus KBTU мүшесі.',
      'Zhyly Zhurek KBTU волонтері.',
    ],
  },
  highSchool: null,
  subjects: [],

  certificates: [
    {
      name: 'Terricon Valley Accelerator',
      by: 'Terricon Valley',
      date: 'Сәу 2026',
      text: 'Dresscode-ты жасаған акселерациялық бағдарламаны бітіргені туралы сертификат.',
      skills: ['Full-stack әзірлеу', 'Өнім менеджменті', 'Негізін қалаушы'],
    },
    {
      name: 'Enactus Kazakhstan Acceleration Winter Camp 2026',
      by: 'Enactus Kazakhstan',
      date: 'Қаң 2026',
      text: 'Көшбасшылық және кәсіпкерлікті дамыту бойынша Winter Business Acceleration Program қатысушысының сертификаты: 72 академиялық сағат, 2026 жылғы 11–16 қаңтар, Алматы облысы.',
      skills: [],
    },
  ],
  honors: [
    { name: 'Алматы марафоны 2025', by: '', date: 'Қыр 2025', text: 'Сертификат.' },
    { name: 'Freshmen Orientation Week', by: 'ҚБТУ', date: 'Там 2025', text: 'Сертификат.' },
    {
      name: 'Enactus Kazakhstan National Expo 2025',
      by: 'Enactus Kazakhstan',
      date: 'Сәу 2025',
      text: 'Enactus Kazakhstan ұлттық көрмесінің сертификаты.',
    },
  ],
  volunteering: [
    {
      role: 'Волонтер',
      org: 'Zhyly Zhurek KBTU',
      period: 'Қыр 2025 — Ақп 2026',
      duration: '6 ай',
      text: 'Іс-шараларды үйлестіруге және ұйымдастыруға көмектестім.',
    },
    {
      role: 'Волонтер',
      org: 'Younglife',
      period: 'Мау 2025',
      duration: '1 ай',
      text: 'Балалармен волонтер болдым. Балаларға нағыз дос болып, олармен бірге шын жүректен қуандым.',
    },
  ],

  skills: [
    { group: 'Тілдер', items: ['TypeScript', 'Go'] },
    { group: 'Фронтенд', items: ['React', 'Next.js'] },
    { group: 'Бэкенд', items: ['Node.js', 'NestJS', 'PostgreSQL'] },
    { group: 'DevOps', items: ['Docker'] },
    { group: 'ML / IoT', items: ['TensorFlow', 'Arduino'] },
    { group: 'Өнім', items: ['Өнім менеджменті', 'Өнімді әзірлеу', 'Тәлімгерлік'] },
  ],
  skillsUsed: [
    { skill: 'Full-stack әзірлеу', where: 'Impact Admissions · Terricon Valley · Enactus' },
    { skill: 'Фронтенд әзірлеу', where: 'React, Next.js' },
    { skill: 'Бэкенд әзірлеу', where: 'Node.js, NestJS, PostgreSQL' },
    { skill: 'Өнім менеджменті', where: 'Dresscode · Terricon Valley Accelerator' },
    { skill: 'Өнімді әзірлеу', where: 'Enactus · Head of Development' },
    { skill: 'Негізін қалаушы', where: 'Dresscode' },
    { skill: 'Тәлімгерлік', where: 'Enactus · Head of Development' },
    { skill: 'TensorFlow', where: 'RoadVisionAI' },
    { skill: 'Arduino', where: 'Prometheus' },
  ],

  contacts: [
    { label: 'LinkedIn', value: 'in/yerdos-yerentalov', href: 'https://www.linkedin.com/in/yerdos-yerentalov-20875b370/' },
    { label: 'GitHub', value: 'github.com/Yerektus', href: 'https://github.com/Yerektus' },
  ],
  privacy: [
    'Сайтта тек өзім жариялауды шешкен ақпарат бар: аты-жөнім, қалам, білімім, тәжірибем және ашық кәсіби сілтемелерім. Мұнда телефон нөмірі, үй мекенжайы, бағалар мен құжаттар жоқ.',
    'Сайтта формалар, аккаунттар, аналитика және бақылау жоқ. Браузер келесі жолы сайт дәл солай ашылуы үшін тек таңдалған тіл мен дыбыс параметрін (localStorage) есте сақтайды.',
    'Хостинг провайдері стандартты сервер журналдарын сақтауы мүмкін. Логотиптер өз ұйымдарына тиесілі және тек менің тәжірибемді көрсету үшін қолданылған.',
  ],
}

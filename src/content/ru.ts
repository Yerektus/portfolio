// Русская версия. Источники: профиль LinkedIn, мой пост в LinkedIn про MVP
// сервиса патентов, сертификат Enactus Winter Camp.
import type { Content } from './types'

const plural = (n: number, one: string, few: string, many: string) => {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return one
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few
  return many
}

export const ru: Content = {
  meta: {
    title: 'Ердос Еренталов — Full-Stack веб-разработчик',
    description:
      'Личный сайт Ердоса Еренталова: full-stack веб-разработчик и студент направления «Информатика» в КБТУ, Алматы.',
  },

  ui: {
    back: 'Назад',
    sound: 'Звук',
    soundOn: 'Звук включён',
    soundOff: 'Звук выключен',
    loading: 'Загрузка',
    language: 'Язык',
    textVersion: 'Текстовая версия',
    view3d: '3D-версия',
    audience: { label: 'Версия для', human: 'Человек', machine: 'Машина', copy: 'Копировать Markdown', copied: 'Скопировано' },
    skipToContent: 'Перейти к содержимому',
    sections: 'Разделы',
    welcome: 'Добро пожаловать в моё портфолио',
    startingUp: 'Запуск',
    close: (name) => `Закрыть «${name}»`,
    openComputer: 'Открыть компьютер',
    logoAlt: (org) => `Логотип ${org}`,
    items: (n) => `${n} ${plural(n, 'объект', 'объекта', 'объектов')}`,
    present: 'Сейчас',
    doubleClickHint: 'Дважды щёлкните по папке, чтобы посмотреть мои работы. Клавиши 1–6 открывают основные разделы, Enter — выбранную иконку.',
    headings: {
      home: 'Главная',
      now: 'Сейчас',
      story: 'Моя история',
      approach: 'Подход',
      interests: 'Интересы',
      plans: 'Планы',
      whatIDid: 'Что я делал',
      skills: 'Навыки',
      highlights: 'Достижения',
      details: 'Подробности',
      tags: 'Теги',
      certificates: 'Сертификаты',
      honors: 'Награды',
      volunteering: 'Волонтёрство',
      techStack: 'Стек технологий',
      whereUsed: 'Где я их применял',
      sayHi: 'Напишите мне',
      activities: 'Активности и сообщества',
      education: 'Образование',
      highSchool: 'Школа',
      subjects: 'Пройденные предметы',
      experience: 'Опыт',
      projects: 'Проекты',
      achievements: 'Достижения и активности',
      achievementsShort: 'Достижения',
      contact: 'Контакты',
      privacy: 'Конфиденциальность',
      about: 'Обо мне',
    },
    labels: { location: 'Город', status: 'Статус', issued: 'Выдан' },
    files: {
      portfolio: 'Портфолио',
      about: 'Обо мне',
      work: 'Работа',
      projects: 'Проекты',
      education: 'Образование',
      skills: 'Навыки',
      contact: 'Контакты',
      kbtu: 'КБТУ',
      highSchool: 'Школа',
      subjects: 'Предметы',
      certificates: 'Сертификаты',
      honors: 'Награды',
      volunteering: 'Волонтёрство',
      plans: 'Планы',
    },
    folderInfo: { work: 'Окт 2024 — сейчас', workRole: 'Full-stack', projects: '2022 — 2026', education: 'Информатика' },
    enactusRolesNote: 'Мои роли в Enactus — в папке «Работа».',
    contactIntro:
      'Открыт к full-stack вакансиям и интересным продуктам: в Алматы, гибрид или удалённо. Пишите мне в LinkedIn или загляните в мой код на GitHub.',
    credits:
      '3D-модель «Apple II Computer» — dark_igorek (CC BY 4.0) · «Metal Office Desk» — Ulan Cabanilla, Poly Haven (CC0) · Звуки: Freesound и Kenney (CC0) · Шрифт: ChicagoFLF (общественное достояние).',
  },

  person: {
    name: 'Ердос Еренталов',
    title: 'Full-Stack веб-разработчик',
    location: 'Алматы, Казахстан',
    status: 'Открыт к работе · Алматы · Гибрид / удалённо',
  },
  intro:
    'Привет, я Ердос — full-stack веб-разработчик и студент направления «Информатика» в КБТУ, Алматы. Делаю веб-продукты на TypeScript, React и NestJS и руковожу технической командой в Enactus Kazakhstan.',
  about: [
    'Я full-stack разработчик и делаю масштабируемые и качественные веб-приложения.',
    'Как Head of Development в Enactus, я руковожу технической командой, выстраиваю менторство и онбординг и участвую в реальных проектах с социальным эффектом, в том числе в национальных конкурсах социального предпринимательства.',
  ],
  story: [
    'Я начинающий предприниматель, и моя цель — создавать продукты, которые упрощают жизнь людей.',
    'Долгое время я совершал классическую ошибку разработчика: верил, что хорошей архитектуры и чистого кода достаточно для успеха.',
    'В начале 2026 года я закрыл свой очередной проект, сервис для написания патентов, на стадии MVP. Это было болезненно, но стало важным уроком: пользователям не важен код, им важна ценность.',
    'После общения с опытными предпринимателями я полностью пересмотрел свой подход. Теперь я начинаю разработку не с написания кода, а с общения с потенциальными клиентами и изучения их болей.',
  ],
  approach:
    'Пользователям важна ценность, а не код. Я начинаю продукт с разговоров с теми, кто будет им пользоваться, и с понимания их проблем, а потом уже пишу код.',
  now: [
    'Учусь на направлении «Информатика» в Казахстанско-Британском техническом университете (до мая 2028).',
    'Head of Development в Enactus Kazakhstan.',
    'Открыт к full-stack вакансиям в Алматы, в гибридном или удалённом формате.',
  ],
  interests: [],
  plans: [],

  experience: [
    {
      role: 'Основатель',
      org: 'Dresscode · Terricon Valley',
      period: 'Фев 2026 — Апр 2026',
      duration: '3 мес.',
      meta: 'Полная занятость · Акселерационная программа',
      summary:
        'Основал Dresscode и прошёл с ним акселерационную программу Terricon Valley. Dresscode — ИИ-стилист, который помогает найти свой стиль.',
      did: [
        'Разработал ИИ-стилиста, который помогает людям найти свой стиль.',
        'Совмещал роль основателя с продакт-менеджментом и full-stack разработкой.',
        'Завершил акселератор и получил сертификат об окончании Terricon Valley Accelerator.',
      ],
      skills: ['Основатель', 'Продакт-менеджмент', 'Full-stack разработка'],
    },
    {
      role: 'Full-stack разработчик',
      org: 'Impact Admissions',
      period: 'Ноя 2025 — Фев 2026',
      duration: '4 мес.',
      meta: 'Полная занятость · Гибрид',
      summary: 'Full-stack разработчик: работал с бэкендом и фронтендом продукта на NestJS и React.',
      did: [
        'Разрабатывал и поддерживал бэкенд-сервисы.',
        'Проектировал и интегрировал API.',
        'Исправлял ошибки и оптимизировал производительность.',
        'Масштабировал приложение под растущую нагрузку.',
        'Улучшал качество кода, стабильность системы и общую надёжность продукта за счёт постоянных доработок.',
      ],
      skills: ['NestJS', 'React', 'Full-stack разработка'],
    },
    {
      role: 'Head of Development',
      org: 'Enactus Kazakhstan',
      period: 'Авг 2025 — сейчас',
      meta: 'Волонтёрство · Образование',
      summary: 'Руковожу развитием технической команды Enactus Kazakhstan и работой над проектами с социальным эффектом.',
      did: [
        'Организую онбординг новых участников технической команды.',
        'Выстраиваю менторство и обмен знаниями.',
        'Вовлекаю участников в реальные проекты с социальным эффектом.',
        'Участвую в проектах, которые выступают на национальных конкурсах социального предпринимательства.',
      ],
      skills: ['Менторство', 'Разработка продукта', 'Full-stack разработка'],
      highlights: [
        'Вырос из Software Developer до Head of Development (август 2025).',
        'Enactus Kazakhstan Acceleration Winter Camp 2026: сертификат участника.',
      ],
    },
    {
      role: 'Software Developer',
      org: 'Enactus Kazakhstan',
      period: 'Окт 2024 — Авг 2025',
      duration: '11 мес.',
      meta: 'Волонтёрство · Образование',
      summary: 'Пришёл в Enactus на первом курсе КБТУ как разработчик.',
      did: ['Участвовал в создании цифровых решений для проектов социального предпринимательства.'],
      highlights: ['Enactus Kazakhstan National Expo 2025: сертификат (апрель 2025).'],
    },
  ],
  jobFileNames: ['Dresscode', 'Impact Admissions', 'Enactus · Head', 'Enactus · Dev'],

  projects: [
    {
      name: 'Dresscode',
      period: 'Фев 2026 — Апр 2026',
      role: 'Основатель',
      summary: 'ИИ-стилист, который помогает найти свой стиль.',
      details: [
        'Создан во время акселерационной программы Terricon Valley.',
        'Совмещал продакт-менеджмент и full-stack разработку.',
        'Итог — сертификат об окончании Terricon Valley Accelerator.',
      ],
      tags: ['ИИ', 'Продукт', 'Full-stack'],
    },
    {
      name: 'Сервис для патентов',
      period: 'Закрыт в начале 2026',
      role: 'Основатель',
      summary: 'Сервис для написания патентов.',
      details: [
        'Дошёл до стадии MVP, после чего я его закрыл.',
        'Урок: пользователям важен не код, а ценность.',
        'Это изменило мой подход: теперь каждый продукт начинается с разговоров с потенциальными клиентами.',
      ],
      tags: ['MVP', 'Уроки'],
    },
    {
      name: 'RoadVisionAI',
      period: 'Окт 2023 — Мар 2024',
      role: 'Исследовательский проект',
      summary: 'Мониторинг и анализ состояния дорожного покрытия на карте с помощью методов машинного обучения.',
      details: [
        'Применил машинное обучение (TensorFlow) для оценки состояния дорожного покрытия.',
        'Вывел результаты на карту.',
      ],
      tags: ['TensorFlow', 'ML', 'Карты'],
    },
    {
      name: 'Prometheus',
      period: 'Окт 2022 — Мар 2023',
      role: 'Исследовательский проект',
      summary: 'Система управления IoT-датчиками для оповещений об утечке газа и пожаре.',
      details: ['Построена на Arduino.', 'Управляет IoT-датчиками и отправляет оповещения об утечке газа и пожаре.'],
      tags: ['Arduino', 'IoT'],
    },
  ],

  education: {
    school: 'Казахстанско-Британский технический университет (КБТУ)',
    degree: 'Бакалавриат, информатика (Computer Science)',
    period: 'Сен 2024 — Май 2028',
    activities: 'Enactus KBTU, волонтёрство',
    details: [
      'Учусь на направлении «Информатика», выпуск в мае 2028.',
      'Участник Enactus KBTU.',
      'Волонтёр Zhyly Zhurek KBTU.',
    ],
  },
  highSchool: null,
  subjects: [],

  certificates: [
    {
      name: 'Terricon Valley Accelerator',
      by: 'Terricon Valley',
      date: 'Апр 2026',
      text: 'Сертификат об окончании акселерационной программы, в которой я создал Dresscode.',
      skills: ['Full-stack разработка', 'Продакт-менеджмент', 'Основатель'],
    },
    {
      name: 'Enactus Kazakhstan Acceleration Winter Camp 2026',
      by: 'Enactus Kazakhstan',
      date: 'Янв 2026',
      text: 'Сертификат участника программы Winter Business Acceleration Program по лидерству и развитию предпринимательства: 72 академических часа, 11–16 января 2026, Алматинская область.',
      skills: [],
    },
  ],
  honors: [
    { name: 'Алматы Марафон 2025', by: '', date: 'Сен 2025', text: 'Сертификат.' },
    { name: 'Freshmen Orientation Week', by: 'КБТУ', date: 'Авг 2025', text: 'Сертификат.' },
    {
      name: 'Enactus Kazakhstan National Expo 2025',
      by: 'Enactus Kazakhstan',
      date: 'Апр 2025',
      text: 'Сертификат национальной выставки Enactus Kazakhstan.',
    },
  ],
  volunteering: [
    {
      role: 'Волонтёр',
      org: 'Zhyly Zhurek KBTU',
      period: 'Сен 2025 — Фев 2026',
      duration: '6 мес.',
      text: 'Помогал координировать и организовывать мероприятия.',
    },
    {
      role: 'Волонтёр',
      org: 'Younglife',
      period: 'Июн 2025',
      duration: '1 мес.',
      text: 'Волонтёрил с детьми. Стал ребятам настоящим другом и искренне радовался вместе с ними.',
    },
  ],

  skills: [
    { group: 'Языки', items: ['TypeScript', 'Go'] },
    { group: 'Фронтенд', items: ['React', 'Next.js'] },
    { group: 'Бэкенд', items: ['Node.js', 'NestJS', 'PostgreSQL'] },
    { group: 'DevOps', items: ['Docker'] },
    { group: 'ML / IoT', items: ['TensorFlow', 'Arduino'] },
    { group: 'Продукт', items: ['Продакт-менеджмент', 'Разработка продукта', 'Менторство'] },
  ],
  skillsUsed: [
    { skill: 'Full-stack разработка', where: 'Impact Admissions · Terricon Valley · Enactus' },
    { skill: 'Фронтенд-разработка', where: 'React, Next.js' },
    { skill: 'Бэкенд-разработка', where: 'Node.js, NestJS, PostgreSQL' },
    { skill: 'Продакт-менеджмент', where: 'Dresscode · Terricon Valley Accelerator' },
    { skill: 'Разработка продукта', where: 'Enactus · Head of Development' },
    { skill: 'Основатель', where: 'Dresscode' },
    { skill: 'Менторство', where: 'Enactus · Head of Development' },
    { skill: 'TensorFlow', where: 'RoadVisionAI' },
    { skill: 'Arduino', where: 'Prometheus' },
  ],

  contacts: [
    { label: 'LinkedIn', value: 'in/yerdos-yerentalov', href: 'https://www.linkedin.com/in/yerdos-yerentalov-20875b370/' },
    { label: 'GitHub', value: 'github.com/Yerektus', href: 'https://github.com/Yerektus' },
  ],
  privacy: [
    'На сайте только то, что я сам решил опубликовать: имя, город, образование, опыт и публичные профессиональные ссылки. Здесь нет телефона, домашнего адреса, оценок и документов.',
    'На сайте нет форм, аккаунтов, аналитики и трекинга. Браузер запоминает только выбранный язык и настройку звука (localStorage), чтобы в следующий раз сайт открылся так же.',
    'Хостинг-провайдер может хранить стандартные серверные логи и ставить технический cookie для защиты сайта от ботов. Логотипы принадлежат своим организациям и показаны только для иллюстрации моего опыта.',
  ],
}

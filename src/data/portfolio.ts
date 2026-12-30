export type Lang = 'ru' | 'en';

export interface ProjectItem {
  title: string;
  desc: string;
  tags: string[];
  link: string;
  demo?: string;
  demoLabel?: string;
}

export interface SkillItem {
  name: string;
  img: string;
}

export const socialLinks = {
  linkedin: 'https://www.linkedin.com/in/ivan-ostrovsky-3216103b6/',
  github: 'https://github.com/OstrovskyIv',
  telegram: 'https://t.me/Bambuk_lov',
};

export const skillsList: SkillItem[] = [
  { name: 'Vue.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
  { name: 'Nuxt 3', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nuxtjs/nuxtjs-original.svg' },
  { name: 'TypeScript', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'JavaScript', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'Pinia', img: 'https://api.iconify.design/logos/pinia.svg' },
  { name: 'Tailwind', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'HTML5', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'Git', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'Node.js', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
];

export const translations = {
  ru: {
    aboutHeader: 'О МОЁМ ПУТИ',
    stackHeader: 'ТЕХНОЛОГИИ',
    projectsHeader: 'ПРОЕКТЫ',
    bio: 'Frontend-разработчик со специализацией на экосистеме Vue 3, Nuxt 3 и TypeScript. За плечами более года опыта в коммерческой разработке и фрилансе: от оптимизации существующих платформ до запуска проектов под ключ. Участвовал в командной разработке Telegram-бота для трейдинга, игровых порталов и e-commerce. Особое внимание уделяю продуманной логике, безопасности клиентской части, чистой компонентной архитектуре и идеальному адаптиву. Уверенно связываю интерфейс с бэкендом через REST API и WebSockets.',
    nav: ['Главная', 'Обо мне', 'Навыки', 'Проекты'],
    footer: 'Адски хороший код — 2026',
    projects: [
      {
        title: 'Trading Mini App',
        desc: 'Командная разработка Telegram Mini App для трейдинга. Интерактивные свечные графики, аналитика рынка и геймификация.',
        tags: ['Vue 3', 'ECharts', 'FSD', 'Telegram API'],
        link: 'https://github.com/GodSpeedsT/telegram-trading-mini-app',
      },
      {
        title: 'STEM Quest: Case #26',
        desc: 'Коммерческий образовательный веб-квест с навигацией по QR-кодам, 5 станциями, системой улик и генератором QR для печати.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'QR Code'],
        link: 'https://github.com/OstrovskyIv/STEM-quest-order',
      },
      {
        title: 'Last Zone: STALKER RP',
        desc: 'Атмосферный веб-портал и интерактивный КПК-справочник для игрового проекта на базе архитектуры FSD и Cloudflare API.',
        tags: ['Vue 3', 'FSD', 'TypeScript', 'Tailwind'],
        link: 'https://github.com/OstrovskyIv/STALKER_ROLE_PLAY',
      },
      {
        title: 'TravelMap',
        desc: 'Fullstack тревел-атлас и дневник путешествий с кастомным движком карты мира на D3.js, маршрутами и системой достижений.',
        tags: ['Vue 3', 'D3.js', 'Pinia', 'Express'],
        link: 'https://github.com/OstrovskyIv/TravelMap',
      },
    ] as ProjectItem[],
  },
  en: {
    aboutHeader: 'ABOUT MY PATH',
    stackHeader: 'TECH STACK',
    projectsHeader: 'FEATURED WORK',
    bio: 'Frontend Developer specializing in the Vue 3, Nuxt 3, and TypeScript ecosystem. Backed by 1+ year of experience in commercial development and freelance — from optimizing existing platforms to delivering turnkey web applications. Contributed to team development of a Telegram trading mini-app, gaming portals, and e-commerce systems. Focused on solid application logic, client-side security, clean component architecture, and responsive design. Seamlessly integrate interfaces with backends via REST APIs and WebSockets.',
    nav: ['Home', 'About', 'Skills', 'Projects'],
    footer: 'Devilishly good code — 2026',
    projects: [
      {
        title: 'Trading Mini App',
        desc: 'Team development of a Telegram Mini App for trading. Interactive candlestick charts, market analytics, and gamification.',
        tags: ['Vue 3', 'ECharts', 'FSD', 'Telegram API'],
        link: 'https://github.com/GodSpeedsT/telegram-trading-mini-app',
      },
      {
        title: 'STEM Quest: Case #26',
        desc: 'Commercial educational web quest with QR code navigation, 5 STEM stations, clue tracking, and a printable QR generator.',
        tags: ['Vue 3', 'TypeScript', 'Pinia', 'QR Code'],
        link: 'https://github.com/OstrovskyIv/STEM-quest-order',
      },
      {
        title: 'Last Zone: STALKER RP',
        desc: 'Atmospheric web portal and interactive PDA encyclopedia built with FSD architecture and Cloudflare Workers API.',
        tags: ['Vue 3', 'FSD', 'TypeScript', 'Tailwind'],
        link: 'https://github.com/OstrovskyIv/STALKER_ROLE_PLAY',
      },
      {
        title: 'TravelMap',
        desc: 'Full-stack interactive world atlas and travel diary powered by a custom D3.js map engine, route builder, and achievements.',
        tags: ['Vue 3', 'D3.js', 'Pinia', 'Express'],
        link: 'https://github.com/OstrovskyIv/TravelMap',
      },
    ] as ProjectItem[],
  },
};

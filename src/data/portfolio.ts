export type Lang = 'ru' | 'en';

export interface ProjectItem { title: string; desc: string; tags: string[]; link: string; }
export interface SkillItem { name: string; img: string; }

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
    aboutHeader: "О МОЁМ ПУТИ", stackHeader: "ТЕХНОЛОГИИ", projectsHeader: "ПРОЕКТЫ",
    bio: "Frontend-разработчик со специализацией на экосистеме Vue 3, Nuxt 3 и TypeScript. За плечами более года опыта в коммерческой разработке и фрилансе: от оптимизации существующих платформ до запуска проектов под ключ. Участвовал в командной разработке Telegram-бота для трейдинга, игровых порталов и e-commerce. Особое внимание уделяю продуманной логике, безопасности клиентской части, чистой компонентной архитектуре и идеальному адаптиву. Уверенно связываю интерфейс с бэкендом через REST API и WebSockets.",
    nav: ["Главная", "Обо мне", "Навыки", "Проекты"], footer: "Адски хороший код — 2025",
    projects: [
      { title: "Trading Mini App", desc: "Главный фронтенд-разработчик трейдинг бота. Сложные графики и real-time данные.", tags: ["Vue 3", "Trading", "WebSockets"], link: "https://github.com/GodSpeedsT/telegram-trading-mini-app" },
      {
        title: "Last Zone: STALKER RP",
        desc: "Атмосферный промо-сайт для ролевого проекта в сеттинге S.T.A.L.K.E.R. Реализована сложная верстка и продвинутые анимации.",
        tags: ["S.T.A.L.K.E.R", "GSAP", "UI/UX"],
        link: "https://github.com/OstrovskyIv/STALKER_ROLE_PLAY"
      },
      { title: "Web Shopping Store", desc: "Интернет-магазин с корзиной и каталогом товаров.", tags: ["E-commerce", "Vue", "State"], link: "https://github.com/OstrovskyIv/web_shopping_store.git" },
      { title: "Travel Map", desc: "Интерактивная карта путешествий для отслеживания маршрутов.", tags: ["Leaflet", "Maps", "TS"], link: "https://github.com/OstrovskyIv/TravelMap.git" }
    ]
  },
  en: {
    aboutHeader: "ABOUT MY PATH", stackHeader: "TECH STACK", projectsHeader: "FEATURED WORK",
    bio: "Frontend Developer specializing in the Vue 3, Nuxt 3, and TypeScript ecosystem. Backed by 1+ year of experience in commercial development and freelance — from optimizing existing platforms to delivering turnkey web applications. Contributed to team development of a Telegram trading mini-app, gaming portals, and e-commerce systems. Focused on solid application logic, client-side security, clean component architecture, and responsive design. Seamlessly integrate interfaces with backends via REST APIs and WebSockets.",
    nav: ["Home", "About", "Skills", "Projects"], footer: "Devilishly good code — 2025",
    projects: [
      { title: "Trading Mini App", desc: "Lead Frontend Developer for a trading bot. Complex charts and real-time data.", tags: ["Vue 3", "Trading", "WebSockets"], link: "https://github.com/GodSpeedsT/telegram-trading-mini-app" },
      {
        title: "Last Zone: STALKER RP",
        desc: "Atmospheric promotional website for a S.T.A.L.K.E.R. RolePlay project. Features complex layouts and advanced animations.",
        tags: ["S.T.A.L.K.E.R", "GSAP", "UI/UX"],
        link: "https://github.com/OstrovskyIv/STALKER_ROLE_PLAY"
      },
      { title: "Web Shopping Store", desc: "Full-featured online store with a shopping cart and product catalog.", tags: ["E-commerce", "Vue", "State"], link: "https://github.com/OstrovskyIv/web_shopping_store.git" },
      { title: "Travel Map", desc: "Interactive travel map for tracking routes and locations.", tags: ["Leaflet", "Maps", "TS"], link: "https://github.com/OstrovskyIv/TravelMap.git" }
    ]
  }
};

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import AuroraBackground from './components/AuroraBackground.vue';
import ShinyText from './components/ShinyText.vue';

const currentLang = ref<'ru' | 'en'>('en');
const isHeaderHidden = ref(false);
const isSocialOpen = ref(false);
let hideTimer: ReturnType<typeof setTimeout> | null = null;

const resetTimer = () => {
  isHeaderHidden.value = false;
  if (hideTimer) clearTimeout(hideTimer);

  if (window.innerWidth < 768) {
    hideTimer = setTimeout(() => {
      if (!isSocialOpen.value) {
        isHeaderHidden.value = true;
      }
    }, 5000);
  }
};

onMounted(() => {
  resetTimer();
  window.addEventListener('scroll', resetTimer, { passive: true });
  window.addEventListener('touchstart', resetTimer, { passive: true });
});

onUnmounted(() => {
  if (hideTimer) clearTimeout(hideTimer);
  window.removeEventListener('scroll', resetTimer);
  window.removeEventListener('touchstart', resetTimer);
});

const t = {
  ru: {
    aboutHeader: "О МОЁМ ПУТИ", stackHeader: "ТЕХНОЛОГИИ", projectsHeader: "ПРОЕКТЫ",
    bio: "Специализируюсь на создании масштабируемых веб-приложений с использованием Vue 3 и TypeScript. Мой подход базируется на архитектуре FSD. Опыт 1.5+ года. Участвовал в разработке трейдинг-ботов, RP-проектов и e-commerce систем. Владею фронтенд и бэкенд технологиями (Java, Python, Go).",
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
    bio: "Specializing in building scalable web applications with Vue 3 and TypeScript. My approach is based on FSD architecture. 1.5+ years of experience. Involved in developing trading bots, RP projects, and e-commerce systems. Proficient in both frontend and backend (Java, Python, Go).",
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

const content = computed(() => t[currentLang.value]);
const sectionIds: string[] = ['home', 'about', 'stack', 'projects'];
const scrollTo = (id: string | undefined) => {
  if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

const lavaBlobs = Array.from({ length: 8 }).map((_, i) => ({
  id: i,
  left: Math.random() * 100,
  size: 300 + Math.random() * 300,
  duration: 20 + Math.random() * 15,
  delay: Math.random() * -30,
  opacity: 0.04 + Math.random() * 0.04,
  color: i % 2 === 0 ? 'rgba(50, 0, 0, 1)' : 'rgba(30, 0, 0, 1)'
}));

const languages = [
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
</script>

<template>
  <div class="h-screen overflow-y-scroll snap-y snap-mandatory bg-[#050505] text-white scroll-smooth relative">

    <div class="fixed inset-0 pointer-events-none z-[1] overflow-hidden bg-black">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle,rgba(40,0,0,0.08)_0%,transparent_85%)] animate-pulse-slow"></div>
      <div v-for="blob in lavaBlobs" :key="blob.id"
           class="lava-blob"
           :style="{
             left: blob.left + '%',
             width: blob.size + 'px',
             height: blob.size + 'px',
             animationDelay: blob.delay + 's',
             animationDuration: blob.duration + 's',
             background: `radial-gradient(circle, ${blob.color} 0%, transparent 70%)`,
             opacity: blob.opacity
           }">
      </div>
    </div>

    <header :class="['fixed top-0 left-1/2 -translate-x-1/2 z-[100] w-full px-3 flex flex-col items-center pt-4 md:pt-6 transition-all duration-700 pointer-events-none', isHeaderHidden ? '-translate-y-[85%]' : 'translate-y-0']">
      <div class="max-w-full flex items-center gap-x-1.5 min-[360px]:gap-x-2.5 sm:gap-x-4 md:gap-x-6 lg:gap-x-8 xl:gap-x-10 px-2.5 min-[360px]:px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-2 md:py-3 lg:py-4 bg-zinc-900/95 border border-white/10 rounded-full shadow-2xl backdrop-blur-md pointer-events-auto">
        <nav class="flex items-center gap-x-1.5 min-[360px]:gap-x-2.5 sm:gap-x-4 md:gap-x-6 lg:gap-x-8 xl:gap-x-10">
          <button v-for="(item, i) in content.nav" :key="item" @click="scrollTo(sectionIds[i])"
                  class="text-[9px] min-[360px]:text-[10px] sm:text-xs lg:text-sm xl:text-base font-bold tracking-normal min-[360px]:tracking-wider text-gray-400 hover:text-white transition-all active:scale-95 uppercase whitespace-nowrap">{{ item }}</button>
        </nav>

        <div class="w-[1px] h-4 bg-white/10" />

        <button @click="currentLang = currentLang === 'ru' ? 'en' : 'ru'" class="text-[10px] sm:text-xs lg:text-sm xl:text-base font-black text-red-500 hover:text-white uppercase px-1 transition-colors shrink-0">
          {{ currentLang === 'ru' ? 'EN' : 'RU' }}
        </button>

        <div class="w-[1px] h-3.5 sm:h-4 bg-white/10 shrink-0" />

        <button @click="isSocialOpen = !isSocialOpen" aria-label="Contacts"
                class="sm:hidden flex items-center justify-center w-6 h-6 rounded-full bg-white/5 text-gray-300 hover:text-white active:scale-90 transition-all shrink-0">
          <svg v-if="!isSocialOpen" class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"/></svg>
          <svg v-else class="w-3.5 h-3.5 text-red-500" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>

        <div class="hidden sm:flex items-center gap-x-3 md:gap-x-4 lg:gap-x-5 xl:gap-x-6 shrink-0">
          <a href="https://www.linkedin.com/in/ivan-ostrovsky-3216103b6/" target="_blank" class="text-gray-500 hover:text-[#0077b5] transition-colors">
            <svg class="w-4 h-4 lg:w-5 lg:h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
          </a>
          <a href="https://github.com/OstrovskyIv" target="_blank" class="text-gray-500 hover:text-white transition-colors">
            <svg class="w-4 h-4 lg:w-5 lg:h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          </a>
          <a href="https://t.me/Bambuk_lov" target="_blank" class="text-gray-500 hover:text-red-600 transition-colors">
            <svg class="w-4 h-4 lg:w-5 lg:h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.891 8.146l-1.988 9.33c-.149.675-.548.841-1.115.523l-3.033-2.235-1.463 1.408c-.161.161-.298.298-.611.298l.217-3.091 5.626-5.083c.245-.218-.054-.339-.381-.12l-6.954 4.379-2.997-.938c-.652-.204-.666-.652.136-.964l11.72-4.515c.542-.196 1.017.13 0.842.928z"/></svg>
          </a>
        </div>
      </div>
      <Transition name="language-fade">
        <div v-if="isSocialOpen" class="sm:hidden mt-2.5 flex items-center gap-x-3 px-4 py-2.5 bg-zinc-900/95 border border-white/10 rounded-full shadow-2xl backdrop-blur-md pointer-events-auto">
          <a href="https://www.linkedin.com/in/ivan-ostrovsky-3216103b6/" target="_blank" @click="isSocialOpen = false" class="flex items-center gap-x-1.5 px-2.5 py-1 rounded-full bg-white/5 text-gray-300 hover:text-[#0077b5] text-[11px] font-bold transition-colors">
            <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            <span>LinkedIn</span>
          </a>
          <a href="https://github.com/OstrovskyIv" target="_blank" @click="isSocialOpen = false" class="flex items-center gap-x-1.5 px-2.5 py-1 rounded-full bg-white/5 text-gray-300 hover:text-white text-[11px] font-bold transition-colors">
            <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            <span>GitHub</span>
          </a>
          <a href="https://t.me/Bambuk_lov" target="_blank" @click="isSocialOpen = false" class="flex items-center gap-x-1.5 px-2.5 py-1 rounded-full bg-white/5 text-gray-300 hover:text-red-500 text-[11px] font-bold transition-colors">
            <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm5.891 8.146l-1.988 9.33c-.149.675-.548.841-1.115.523l-3.033-2.235-1.463 1.408c-.161.161-.298.298-.611.298l.217-3.091 5.626-5.083c.245-.218-.054-.339-.381-.12l-6.954 4.379-2.997-.938c-.652-.204-.666-.652.136-.964l11.72-4.515c.542-.196 1.017.13 0.842.928z"/></svg>
            <span>TG</span>
          </a>
        </div>
      </Transition>
      <button v-if="isHeaderHidden" @click="resetTimer" class="mt-4 w-12 h-1.5 bg-red-600/60 rounded-full animate-pulse shadow-[0_0_15px_rgba(220,38,38,0.6)] pointer-events-auto md:hidden"></button>
    </header>

    <section id="home" class="min-h-screen w-full snap-start flex flex-col items-center justify-center relative overflow-hidden p-6 text-center">
      <AuroraBackground />
      <Transition name="language-fade" mode="out-in">
        <div :key="currentLang" class="z-10 flex flex-col items-center gap-y-4">
          <h1 class="text-3xl sm:text-6xl md:text-8xl lg:text-[110px] font-black tracking-tighter uppercase text-white leading-tight">
            <ShinyText :text="currentLang === 'ru' ? 'ИВАН ОСТРОВСКИЙ' : 'IVAN OSTROVSKY'" :speed="4" />
          </h1>
          <p class="text-red-700 font-mono text-[10px] md:text-sm tracking-[1.2em] uppercase animate-pulse">Front-end developer</p>
        </div>
      </Transition>
    </section>

    <section id="about" class="min-h-screen w-full snap-start flex items-center justify-center p-6 md:p-12 lg:p-24 bg-[#08080a]/40 z-10 relative overflow-hidden">
      <div class="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-y-12 lg:gap-x-20 items-center">
        <Transition name="language-fade" mode="out-in">
          <div :key="currentLang" class="flex flex-col gap-y-8 text-center lg:text-left">
            <h2 class="text-4xl md:text-6xl lg:text-8xl font-black text-white italic tracking-tighter uppercase underline decoration-red-900 underline-offset-[10px]">{{ content.aboutHeader }}</h2>
            <p class="text-lg md:text-2xl lg:text-4xl text-gray-300 font-light leading-relaxed">{{ content.bio }}</p>
          </div>
        </Transition>
        <div class="flex justify-center lg:justify-end">
          <div class="card-float-wrapper relative">
            <div class="absolute -inset-6 bg-red-600/10 blur-[60px] rounded-full animate-pulse"></div>
            <div class="relative w-60 h-80 md:w-80 md:h-[480px] bg-zinc-900 border-[10px] border-zinc-800 rounded-[40px] shadow-2xl overflow-hidden group hover:border-red-900/50 transition-all duration-700">
              <img src="/assets/Me.webp" alt="Ivan Photo" fetchpriority="high" loading="eager" class="w-full h-full object-cover grayscale brightness-100 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="stack" class="min-h-screen w-full snap-start flex flex-col items-center justify-center p-6 md:p-12 bg-[#050505]/40 z-10 relative overflow-y-auto">
      <div class="flex flex-col gap-y-12 md:gap-y-16 w-full max-w-7xl px-4 py-20 text-center">
        <div class="flex flex-col gap-y-12">
          <h2 class="text-2xl md:text-5xl font-black text-white/80 tracking-[0.3em] uppercase">{{ content.stackHeader }}</h2>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            <div v-for="skill in languages" :key="skill.name" class="group relative bg-zinc-900/50 border border-white/5 rounded-[24px] p-6 md:p-8 flex flex-col items-center gap-y-4 hover:-translate-y-2 hover:bg-zinc-900 hover:border-red-600/50 hover:shadow-[0_10px_35px_rgba(220,38,38,0.18)] transition-all duration-500 overflow-hidden">
              <div class="absolute top-0 inset-x-6 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img :src="skill.img" class="w-10 h-10 md:w-14 md:h-14 group-hover:scale-110 transition-all object-contain" :alt="skill.name">
              <span class="text-[10px] md:text-xs font-bold tracking-widest text-gray-400 group-hover:text-white transition-colors uppercase">{{ skill.name }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="projects" class="min-h-screen w-full snap-start flex flex-col items-center justify-center p-8 md:p-12 bg-[#08080a]/40 z-10 relative">
      <div class="flex flex-col gap-y-12 md:gap-y-16 w-full max-w-7xl px-4 py-20 text-center">
        <Transition name="language-fade" mode="out-in"><h2 :key="currentLang" class="text-3xl md:text-7xl font-black text-white opacity-10 tracking-[0.2em] uppercase">{{ content.projectsHeader }}</h2></Transition>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          <TransitionGroup name="language-fade">
            <a v-for="p in content.projects" :key="p.title + currentLang" :href="p.link" target="_blank" class="group bg-zinc-900/40 border border-white/5 p-8 md:p-12 rounded-[32px] hover:bg-zinc-900 hover:border-red-600/50 transition-all duration-500 relative overflow-hidden flex flex-col gap-y-6">
              <div class="flex flex-col gap-y-4 relative z-10 text-left">
                <h3 class="text-xl md:text-4xl font-bold text-white uppercase group-hover:text-red-500 transition-colors tracking-tight leading-tight">{{ p.title }}</h3>
                <p class="text-gray-400 text-sm md:text-xl font-light leading-relaxed">{{ p.desc }}</p>
                <div class="flex flex-wrap gap-3"><span v-for="t in p.tags" :key="t" class="px-4 py-1.5 bg-white/5 border border-white/10 text-[9px] md:text-xs font-mono text-red-500 rounded-full font-black uppercase">#{{ t }}</span></div>
              </div>
            </a>
          </TransitionGroup>
        </div>
      </div>
    </section>

    <footer class="w-full text-center z-10 p-12 bg-[#08080a]">
      <p class="text-white/5 font-mono text-[9px] tracking-[1em] uppercase">{{ content.footer }}</p>
    </footer>

    <div class="noise-overlay" />
  </div>
</template>

<style>
body { margin: 0; background: #050505; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; overflow: hidden; }
::-webkit-scrollbar { display: none; }
.snap-start { scroll-snap-align: start; scroll-snap-stop: always; }

.noise-overlay {
  position: fixed; inset: 0; pointer-events: none; z-index: 5; opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://w3.org id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.language-fade-enter-active, .language-fade-leave-active { transition: opacity 0.4s ease, filter 0.4s ease, transform 0.4s ease; }
.language-fade-enter-from { opacity: 0; filter: blur(10px); transform: translateY(5px); }
.language-fade-leave-to { opacity: 0; filter: blur(10px); transform: translateY(-5px); }

.lava-blob { position: absolute; bottom: -350px; border-radius: 50%; animation: lava-float linear infinite; will-change: transform, opacity; }
@keyframes lava-float {
  0% { transform: translateY(0) scale(1) translateX(0); opacity: 0; }
  15% { opacity: 1; }
  50% { transform: translateY(-60vh) scale(1.3) translateX(30px); }
  85% { opacity: 1; }
  100% { transform: translateY(-130vh) scale(0.8) translateX(-20px); opacity: 0; }
}

@keyframes pulse-slow { 0%, 100% { transform: scale(1) translate(-50%, -50%); opacity: 0.4; } 50% { transform: scale(1.05) translate(-50%, -50%); opacity: 0.6; } }
.animate-pulse-slow { animation: pulse-slow 8s ease-in-out infinite; }
.card-float-wrapper { animation: float-card 8s ease-in-out infinite; }
@keyframes float-card { 0%, 100% { transform: translateY(0) rotate(-0.5deg); } 50% { transform: translateY(-20px) rotate(0.5deg); } }
* { margin: 0; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); }
</style>
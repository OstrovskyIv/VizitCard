<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import type { Lang } from '../../data/portfolio';

defineProps<{ currentLang: Lang; navItems: string[] }>();
const emit = defineEmits<{ (e: 'toggle-lang'): void; (e: 'navigate', id: string): void }>();

const sectionIds = ['home', 'about', 'stack', 'projects'];
const isHeaderHidden = ref(false);
const isSocialOpen = ref(false);
let hideTimer: ReturnType<typeof setTimeout> | null = null;

const resetTimer = () => {
  isHeaderHidden.value = false;
  if (hideTimer) clearTimeout(hideTimer);
  if (window.innerWidth < 768) {
    hideTimer = setTimeout(() => { if (!isSocialOpen.value) isHeaderHidden.value = true; }, 5000);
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
</script>

<template>
    <header :class="['fixed top-0 left-1/2 -translate-x-1/2 z-[100] w-full px-3 flex flex-col items-center pt-4 md:pt-6 transition-all duration-700 pointer-events-none', isHeaderHidden ? '-translate-y-[85%]' : 'translate-y-0']">
      <div class="max-w-full flex items-center gap-x-1.5 min-[360px]:gap-x-2.5 sm:gap-x-4 md:gap-x-6 lg:gap-x-8 xl:gap-x-10 px-2.5 min-[360px]:px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-2 md:py-3 lg:py-4 bg-zinc-900/95 border border-white/10 rounded-full shadow-2xl backdrop-blur-md pointer-events-auto">
        <nav class="flex items-center gap-x-1.5 min-[360px]:gap-x-2.5 sm:gap-x-4 md:gap-x-6 lg:gap-x-8 xl:gap-x-10">
          <button v-for="(item, i) in navItems" :key="item" @click="emit('navigate', sectionIds[i] || 'home')"
                  class="text-[9px] min-[360px]:text-[10px] sm:text-xs lg:text-sm xl:text-base font-bold tracking-normal min-[360px]:tracking-wider text-gray-400 hover:text-white transition-all active:scale-95 uppercase whitespace-nowrap">{{ item }}</button>
        </nav>

        <div class="w-[1px] h-4 bg-white/10" />

        <button @click="emit('toggle-lang')" class="text-[10px] sm:text-xs lg:text-sm xl:text-base font-black text-red-500 hover:text-white uppercase px-1 transition-colors shrink-0">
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
</template>

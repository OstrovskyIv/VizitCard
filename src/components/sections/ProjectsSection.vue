<script setup lang="ts">
import type { Lang, ProjectItem } from '../../data/portfolio';

defineProps<{ currentLang: Lang; header: string; projects: ProjectItem[] }>();
</script>

<template>
  <section id="projects" class="min-h-screen w-full snap-start flex flex-col items-center justify-center p-8 md:p-12 bg-[#08080a]/40 z-10 relative">
    <div class="flex flex-col gap-y-12 md:gap-y-16 w-full max-w-7xl px-4 py-20 text-center">
      <Transition name="language-fade" mode="out-in">
        <h2 :key="currentLang" class="text-3xl md:text-7xl font-black text-white opacity-10 tracking-[0.2em] uppercase">{{ header }}</h2>
      </Transition>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        <TransitionGroup name="language-fade">
          <a
            v-for="p in projects"
            :key="p.title + currentLang"
            :href="p.link"
            target="_blank"
            class="group bg-zinc-900/40 border border-white/5 p-8 md:p-12 rounded-[32px] hover:bg-zinc-900 hover:border-red-600/50 transition-all duration-500 relative overflow-hidden flex flex-col gap-y-6"
          >
            <div class="flex flex-col gap-y-4 relative z-10 text-left">
              <h3 class="text-xl md:text-4xl font-bold text-white uppercase group-hover:text-red-500 transition-colors tracking-tight leading-tight">{{ p.title }}</h3>
              <p class="text-gray-400 text-sm md:text-xl font-light leading-relaxed">{{ p.desc }}</p>
              <div class="flex flex-wrap gap-3">
                <span v-for="t in p.tags" :key="t" class="px-4 py-1.5 bg-white/5 border border-white/10 text-[9px] md:text-xs font-mono text-red-500 rounded-full font-black uppercase">#{{ t }}</span>
              </div>
            </div>
          </a>
        </TransitionGroup>
      </div>
    </div>
  </section>
</template>

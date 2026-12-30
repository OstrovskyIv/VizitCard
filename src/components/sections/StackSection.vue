<script setup lang="ts">
import type { SkillItem } from '../../data/portfolio';

defineProps<{ header: string; skills: SkillItem[] }>();
</script>

<template>
  <section id="stack" class="min-h-screen w-full snap-start flex flex-col items-center justify-center p-6 md:p-12 bg-[#050505]/40 z-10 relative overflow-y-auto">
    <div class="flex flex-col gap-y-12 md:gap-y-16 w-full max-w-7xl px-4 py-20 text-center">
      <div class="flex flex-col gap-y-12">
        <h2 class="text-3xl md:text-5xl lg:text-6xl font-black text-white/80 tracking-[0.25em] uppercase">{{ header }}</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          <div
            v-for="skill in skills"
            :key="skill.name"
            class="group relative bg-zinc-900/50 border border-white/5 rounded-[24px] p-6 md:p-8 flex flex-col items-center gap-y-4 hover:-translate-y-2 hover:bg-zinc-900 hover:border-red-600/50 hover:shadow-[0_10px_35px_rgba(220,38,38,0.18)] transition-all duration-500 overflow-hidden"
          >
            <div class="absolute top-0 inset-x-6 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img :src="skill.img" class="w-10 h-10 md:w-14 md:h-14 group-hover:scale-110 transition-all object-contain" :alt="skill.name">
            <span class="text-[10px] md:text-xs font-bold tracking-widest text-gray-400 group-hover:text-white transition-colors uppercase">{{ skill.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

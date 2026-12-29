<script setup lang="ts">
import AuroraBackground from '../ui/AuroraBackground.vue';
import ShinyText from '../ui/ShinyText.vue';
import type { Lang } from '../../data/portfolio';

defineProps<{ currentLang: Lang }>();
</script>

<template>
  <section id="home" class="min-h-screen w-full snap-start flex flex-col items-center justify-center relative overflow-hidden p-6 text-center">
    <AuroraBackground />
    <Transition name="language-fade" mode="out-in">
      <div :key="currentLang" class="z-10 flex flex-col items-center gap-y-4">
        <h1 class="text-3xl sm:text-6xl md:text-8xl lg:text-[110px] font-black tracking-tighter uppercase text-white leading-tight">
          <ShinyText :text="currentLang === 'ru' ? 'ИВАН ОСТРОВСКИЙ' : 'IVAN OSTROVSKY'" :speed="4" />
        </h1>
        <p class="text-red-500 font-mono text-[10px] sm:text-xs md:text-sm tracking-[0.6em] sm:tracking-[1.2em] uppercase animate-pulse">Front-end developer</p>
      </div>
    </Transition>
  </section>
</template>

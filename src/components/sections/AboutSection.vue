<script setup lang="ts">
import type { Lang } from '../../data/portfolio';

defineProps<{ currentLang: Lang; header: string; bio: string }>();
</script>

<template>
  <section id="about" class="min-h-screen w-full snap-start flex items-center justify-center p-6 md:p-12 lg:p-24 bg-[#08080a]/40 z-10 relative overflow-hidden">
    <div class="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-y-12 lg:gap-x-20 items-center">
      <Transition name="language-fade" mode="out-in">
        <div :key="currentLang" class="flex flex-col gap-y-8 text-center lg:text-left">
          <h2 class="text-4xl md:text-6xl lg:text-8xl font-black text-white italic tracking-tighter uppercase underline decoration-red-900 underline-offset-[10px]">{{ header }}</h2>
          <p class="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-gray-300 font-light leading-relaxed">{{ bio }}</p>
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
</template>

<style scoped>
.card-float-wrapper { animation: float-card 8s ease-in-out infinite; }
@keyframes float-card {
  0%, 100% { transform: translateY(0) rotate(-0.5deg); }
  50% { transform: translateY(-20px) rotate(0.5deg); }
}
</style>

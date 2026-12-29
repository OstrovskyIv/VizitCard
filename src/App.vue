<script setup lang="ts">
import { ref, computed } from 'vue';
import { translations, skillsList, type Lang } from './data/portfolio';
import LavaBackground from './components/ui/LavaBackground.vue';
import TheHeader from './components/layout/TheHeader.vue';
import TheFooter from './components/layout/TheFooter.vue';
import HeroSection from './components/sections/HeroSection.vue';
import AboutSection from './components/sections/AboutSection.vue';
import StackSection from './components/sections/StackSection.vue';
import ProjectsSection from './components/sections/ProjectsSection.vue';

const currentLang = ref<Lang>('en');
const content = computed(() => translations[currentLang.value]);

const toggleLang = () => {
  currentLang.value = currentLang.value === 'ru' ? 'en' : 'ru';
};

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};
</script>

<template>
  <div class="h-screen overflow-y-scroll snap-y snap-mandatory bg-[#050505] text-white scroll-smooth relative">
    <LavaBackground />

    <TheHeader
      :current-lang="currentLang"
      :nav-items="content.nav"
      @toggle-lang="toggleLang"
      @navigate="scrollTo"
    />

    <HeroSection :current-lang="currentLang" />

    <AboutSection
      :current-lang="currentLang"
      :header="content.aboutHeader"
      :bio="content.bio"
    />

    <StackSection
      :header="content.stackHeader"
      :skills="skillsList"
    />

    <ProjectsSection
      :current-lang="currentLang"
      :header="content.projectsHeader"
      :projects="content.projects"
    />

    <TheFooter :text="content.footer" />
  </div>
</template>

<style>
body { margin: 0; background: #050505; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; overflow: hidden; }
::-webkit-scrollbar { display: none; }
.snap-start { scroll-snap-align: start; scroll-snap-stop: always; }

.language-fade-enter-active, .language-fade-leave-active { transition: opacity 0.4s ease, filter 0.4s ease, transform 0.4s ease; }
.language-fade-enter-from { opacity: 0; filter: blur(10px); transform: translateY(5px); }
.language-fade-leave-to { opacity: 0; filter: blur(10px); transform: translateY(-5px); }

* { margin: 0; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); }
</style>

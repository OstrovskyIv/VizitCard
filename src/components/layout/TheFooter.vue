<script setup lang="ts">
defineProps<{ text: string }>();
</script>

<template>
  <footer class="w-full text-center z-10 p-12 bg-[#08080a]">
    <p class="text-white/20 font-mono text-[9px] md:text-xs tracking-[0.8em] uppercase">{{ text }}</p>
  </footer>
</template>

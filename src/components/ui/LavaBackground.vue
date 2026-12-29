<script setup lang="ts">
const lavaBlobs = Array.from({ length: 8 }).map((_, i) => ({
  id: i,
  left: Math.random() * 100,
  size: 300 + Math.random() * 300,
  duration: 20 + Math.random() * 15,
  delay: Math.random() * -30,
  opacity: 0.04 + Math.random() * 0.04,
  color: i % 2 === 0 ? 'rgba(50, 0, 0, 1)' : 'rgba(30, 0, 0, 1)'
}));
</script>

<template>
  <div class="fixed inset-0 pointer-events-none z-[1] overflow-hidden bg-black">
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle,rgba(40,0,0,0.08)_0%,transparent_85%)] animate-pulse-slow"></div>
    <div v-for="blob in lavaBlobs" :key="blob.id" class="lava-blob" :style="{ left: blob.left + '%', width: blob.size + 'px', height: blob.size + 'px', animationDelay: blob.delay + 's', animationDuration: blob.duration + 's', background: `radial-gradient(circle, ${blob.color} 0%, transparent 70%)`, opacity: blob.opacity }" />
  </div>
  <div class="noise-overlay" />
</template>

<style scoped>
.noise-overlay {
  position: fixed; inset: 0; pointer-events: none; z-index: 5; opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://w3.org id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
.lava-blob { position: absolute; bottom: -350px; border-radius: 50%; animation: lava-float linear infinite; will-change: transform, opacity; }
@keyframes lava-float { 0% { transform: translateY(0) scale(1) translateX(0); opacity: 0; } 15% { opacity: 1; } 50% { transform: translateY(-60vh) scale(1.3) translateX(30px); } 85% { opacity: 1; } 100% { transform: translateY(-130vh) scale(0.8) translateX(-20px); opacity: 0; } }
@keyframes pulse-slow { 0%, 100% { transform: scale(1) translate(-50%, -50%); opacity: 0.4; } 50% { transform: scale(1.05) translate(-50%, -50%); opacity: 0.6; } }
.animate-pulse-slow { animation: pulse-slow 8s ease-in-out infinite; }
</style>

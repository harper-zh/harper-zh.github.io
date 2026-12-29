<script setup>
import AboutMe from '@/components/AboutMe.vue'
import Research from '@/components/Research.vue'
import DesignArchive from '@/components/DesignArchive.vue'
</script>

<template>
  <div class="portfolio">
    <AboutMe />
    <section id="projects" aria-label="Projects and publications">
      <Research />
    </section>
    <DesignArchive id="design" />
    <section id="sketch">
      <h2>Sketch</h2>
      <a class="text-link" href="https://www.xiaohongshu.com/user/profile/5fe15f78000000000101c1a9"
        target="_blank" rel="noopener noreferrer">Sketches and daily drawings on Xiaohongshu ↗</a>
    </section>
  </div>
</template>

<style scoped>
.portfolio { max-width: 960px; margin: auto; }
.portfolio > :not(:first-child) { border-top: 1px solid var(--line); padding: 38px 0; }
#sketch { display: grid; grid-template-columns: 23% 1fr; gap: 5%; padding-bottom: 72px; }
@media (max-width: 680px) {
  #sketch { grid-template-columns: 1fr; gap: 12px; }
}
</style>

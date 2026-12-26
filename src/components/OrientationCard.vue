<script setup>
import { orientation as project } from '@/data/projects'
defineProps({ home: Boolean })
</script>

<template>
  <article>
    <p class="eyebrow">{{ project.type }}</p>
    <h3><RouterLink :to="project.path">{{ project.title }}</RouterLink></h3>
    <p class="muted">{{ home ? project.introduction : project.description }}</p>
    <RouterLink class="text-link" :to="project.path">Explore the research →</RouterLink>
  </article>
</template>

<style scoped>
article { border-block: 1px solid var(--line); padding: 20px 0; }
.eyebrow { color: #286942; font-weight: 600; }
h3 { font-size: 18px; }
h3 a:hover { text-decoration: underline; }
.muted { max-width: 80ch; margin: 8px 0 12px; }
</style>

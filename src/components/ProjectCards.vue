<script setup>
import { fabricationProjects } from '@/data/projects'
defineProps({ minimal: Boolean })
</script>
<template>
  <div class="project-grid">
    <RouterLink v-for="(project, index) in fabricationProjects" :key="project.slug" :to="'/projects/' + project.slug" class="project-card" :class="{ featured: index === 0 }">
      <svg v-if="project.imageViewBox" class="project-cover" :viewBox="project.imageViewBox" preserveAspectRatio="xMidYMax slice" role="img" :aria-label="project.alt">
        <image :href="project.image" width="1500" height="1500" />
      </svg>
      <img v-else :src="project.image" :alt="project.alt" loading="lazy" />
      <div class="project-card-copy">
        <p v-if="!minimal" class="eyebrow">{{ project.type }}</p>
        <h3>{{ project.title }}</h3>
        <p class="muted">{{ project.description }}</p>
        <span v-if="!minimal" class="text-link">View project <span aria-hidden="true">→</span></span>
      </div>
    </RouterLink>
  </div>
</template>

<style scoped>
.project-cover { display: block; width: 100%; height: 230px; overflow: hidden; }
@media (max-width: 640px) { .project-cover { height: 220px; } }
</style>

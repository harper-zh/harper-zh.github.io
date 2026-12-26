<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Orientation from './Orientation.vue'
import { projects, orientation } from '@/data/projects'
import Research0 from './Research0.vue'
import Research1 from './Research1.vue'
import Research2 from './Research2.vue'
const route = useRoute()
const components = { [orientation.slug]: Orientation, 'programmable-transparency': Research1, 'timber-floor-systems': Research0, 'robotic-fabrication': Research2 }
const current = computed(() => components[route.params.slug])
const index = computed(() => projects.findIndex(project => project.slug === route.params.slug))
const next = computed(() => projects[(index.value + 1) % projects.length])
</script>
<template>
  <div>
    <RouterLink class="text-link back-link" to="/projects">← All projects</RouterLink>
    <component :is="current" :key="route.params.slug" />
    <nav class="project-next" aria-label="Project navigation"><RouterLink v-if="current === Orientation" class="text-link" to="/projects">← Back to projects</RouterLink>
      <RouterLink v-else class="text-link" :to="'/projects/' + next.slug">Next: {{ next.title }} →</RouterLink></nav>
  </div>
</template>

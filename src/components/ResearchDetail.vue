<script setup>
import { computed, defineAsyncComponent } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'
import { orientation, projects } from '@/data/projects'

const route = useRoute()
const components = {
  [orientation.slug]: defineAsyncComponent(() => import('./Orientation.vue')),
  'programmable-transparency': defineAsyncComponent(() => import('./Research1.vue')),
  'timber-floor-systems': defineAsyncComponent(() => import('./Research0.vue')),
  'robotic-fabrication': defineAsyncComponent(() => import('./Research2.vue')),
}
const ordered = [orientation, ...projects.filter(p => p.slug !== orientation.slug)]
const current = computed(() => components[route.params.slug])
const nextProject = computed(() => {
  const idx = ordered.findIndex(p => p.slug === route.params.slug)
  if (idx === -1) return null
  return ordered[(idx + 1) % ordered.length]
})
</script>

<template>
  <div class="detail-wrap">
    <nav class="detail-back" aria-label="Breadcrumb">
      <RouterLink to="/projects" class="back-pill">
        <ChevronLeftIcon class="chev" aria-hidden="true" />
        <span>Projects and Publications</span>
      </RouterLink>
    </nav>
    <component :is="current" :key="route.params.slug" />
    <nav v-if="nextProject" class="project-next" aria-label="Next project">
      <span class="next-label">Next project</span>
      <RouterLink :to="'/projects/' + nextProject.slug" class="next-link">
        <span>{{ nextProject.title }}</span>
        <ChevronRightIcon class="chev" aria-hidden="true" />
      </RouterLink>
    </nav>
  </div>
</template>

<style scoped>
.detail-wrap {
  max-width: 900px;
  margin: auto;
}
.detail-back {
  margin-bottom: 28px;
}
.back-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.875rem;
  color: #505b55;
  padding: 5px 12px 5px 9px;
  border: 1px solid var(--line);
  border-radius: 999px;
  transition: color 0.2s var(--ease-out), border-color 0.2s var(--ease-out), background 0.2s var(--ease-out);
}
.back-pill:hover {
  color: var(--accent);
  border-color: var(--accent);
  background: var(--accent-soft);
  text-decoration: none;
}
.chev {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}
.project-next {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  margin-top: 56px;
  padding-top: 26px;
  border-top: 1px solid var(--line);
}
.next-label {
  font-size: 0.8125rem;
  color: #505b55;
}
.next-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 1.0625rem;
  color: var(--accent);
}
</style>

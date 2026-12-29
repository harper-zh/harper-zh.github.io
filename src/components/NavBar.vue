<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const sections = ['Home', 'Projects', 'Design', 'Sketch']
const active = ref('Home')
function trackSection() {
  if (route.path !== '/') {
    active.value = route.path.startsWith('/projects/') ? 'Projects' : ''
    return
  }
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
  active.value = atEnd ? 'Sketch' : sections.findLast(name =>
    document.getElementById(name.toLowerCase())?.getBoundingClientRect().top <= Math.max(115, window.innerHeight * .24)
  ) || 'Home'
}
watch(() => route.path, trackSection, { flush: 'post' })
onMounted(() => {
  trackSection()
  window.addEventListener('scroll', trackSection, { passive: true })
  window.addEventListener('resize', trackSection)
})
onUnmounted(() => {
  window.removeEventListener('scroll', trackSection)
  window.removeEventListener('resize', trackSection)
})
</script>

<template>
  <header class="site-header">
    <RouterLink class="site-name" to="/#home">Yuan Zhang</RouterLink>
    <nav aria-label="Main navigation">
      <RouterLink v-for="name in sections" :key="name" :to="'/#' + name.toLowerCase()" custom v-slot="{ href, navigate }">
        <a :href="href" @click="navigate" :class="{ 'nav-active': active === name }"
          :aria-current="active === name ? 'location' : undefined">{{ name }}</a>
      </RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.site-header { position: sticky; top: 0; background: var(--color-background); z-index: 30; }
@media (max-width: 430px) {
  .site-header { flex-direction: column; padding: 10px 0; }
  .site-header nav { width: 100%; justify-content: space-between; }
}
.site-name {
  transition: color 0.2s var(--ease-out);
}
.site-name:hover {
  color: var(--accent);
}
nav a {
  position: relative;
  border-bottom: none;
  color: #44504b;
  transition: color 0.2s var(--ease-out);
}
nav a::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1.5px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.24s var(--ease-out);
}
nav a:hover,
nav a.nav-active {
  color: var(--accent);
}
nav a:hover::after,
nav a.nav-active::after {
  transform: scaleX(1);
}
</style>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import NavBar from './components/NavBar.vue'
import 'primeicons/primeicons.css'
import { useRoute } from 'vue-router'

const route = useRoute()
const scrollProgress = ref(0)
const showProgress = ref(false)

function updateScroll() {
  const doc = document.documentElement
  const max = doc.scrollHeight - doc.clientHeight
  if (max <= 120) {
    showProgress.value = false
    scrollProgress.value = 0
    return
  }
  showProgress.value = window.scrollY > 24
  scrollProgress.value = Math.min(1, Math.max(0, window.scrollY / max))
}

onMounted(() => {
  updateScroll()
  window.addEventListener('scroll', updateScroll, { passive: true })
  window.addEventListener('resize', updateScroll, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('scroll', updateScroll)
  window.removeEventListener('resize', updateScroll)
})
</script>

<template>
  <div
    v-show="showProgress"
    class="scroll-progress"
    :style="{ transform: `scaleX(${scrollProgress})` }"
    aria-hidden="true"
  />
  <a class="skip-link" href="#main-content">Skip to content</a>
  <div class="site-shell" :class="{ 'reference-home': route.path === '/' }">
    <NavBar />
    <main id="main-content" tabindex="-1">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>
    </main>
    <footer class="site-footer">
      <span class="footer-label">{{ route.path === '/' ? 'Contact' : 'Yuan Zhang' }}</span>
      <div class="inline-links">
        <a href="mailto:31415926harper@gmail.com" aria-label="Email Yuan Zhang" title="Email">Email</a>
        <a
          href="https://www.linkedin.com/in/yuan-zhang-769104306"
          target="_blank"
          rel="noopener"
          aria-label="Yuan Zhang on LinkedIn"
          title="LinkedIn"
        >LinkedIn</a>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.footer-label {
  color: #505b55;
}
</style>

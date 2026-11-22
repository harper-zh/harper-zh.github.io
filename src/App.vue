<script setup>
import NavBar from './components/NavBar.vue'
import 'primeicons/primeicons.css'
import { useRoute } from 'vue-router'
const route = useRoute()
const fabrication = import.meta.env.MODE === 'fabrication'
</script>
<template>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <div class="site-shell" :class="{ 'reference-home': fabrication && route.path === '/' }">
    <NavBar />
    <main id="main-content" tabindex="-1"><RouterView /></main>
    <footer class="site-footer">
      <span>Yuan Zhang</span>
      <div class="inline-links">
        <a class="footer-icon" href="mailto:31415926harper@gmail.com" aria-label="Email Yuan Zhang" title="Email"><i class="pi pi-envelope" aria-hidden="true"></i></a>
        <a class="footer-icon" href="https://www.linkedin.com/in/yuan-zhang-769104306" target="_blank" rel="noopener" aria-label="Yuan Zhang on LinkedIn" title="LinkedIn"><i class="pi pi-linkedin" aria-hidden="true"></i></a>
        <RouterLink to="/cv">CV</RouterLink>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.footer-icon { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; font-size: 15px; border-radius: 4px; }
.footer-icon:hover { background: #f0f0f0; }
.site-footer { align-items: center; }
.reference-home main { padding: 0; }
.reference-home .site-footer { margin-top: 64px; min-height: 56px; padding: 16px 0; align-items: center; font-size: 11.5px; color: #8a8a8a; }
</style>

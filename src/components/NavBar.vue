<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const menuOpen = ref(false)
watch(() => route.fullPath, () => { menuOpen.value = false })
</script>
<template>
  <header class="site-header">
    <RouterLink class="site-name" to="/">Yuan Zhang</RouterLink>
    <button class="menu-toggle" :aria-expanded="menuOpen" aria-controls="main-nav" @click="menuOpen = !menuOpen">{{ menuOpen ? 'Close' : 'Menu' }}</button>
    <nav id="main-nav" aria-label="Main navigation" :class="{ 'is-open': menuOpen }" @keydown.esc="menuOpen = false">
      <RouterLink to="/" :class="{ 'nav-active': route.path === '/' }">Home</RouterLink>
      <RouterLink to="/projects" :class="{ 'nav-active': route.path.startsWith('/projects') }">Projects and Publications</RouterLink>
      <RouterLink to="/cv" active-class="nav-active">CV</RouterLink>
    </nav>
  </header>
</template>

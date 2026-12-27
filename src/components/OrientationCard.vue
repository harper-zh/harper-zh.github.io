<script setup>
import { orientation as project } from '@/data/projects'
</script>

<template>
  <RouterLink :to="project.path">
    <img src="/dimensions.svg" alt="" />
    <div>
      <h3>{{ project.title }}</h3>
      <p>{{ project.type }}</p>
    </div>
  </RouterLink>
</template>

<style scoped>
a { display: grid; grid-template-columns: 32% 1fr; gap: 5%; align-items: center; }
a:hover { text-decoration: none; }
a:hover h3 { text-decoration: underline; }
p { margin-top: 8px; }
@media(max-width:640px) {
  a { display: block; }
  img { margin-bottom: 16px; }
}
</style>

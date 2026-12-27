<script setup>
import CollaborationFramework from './CollaborationFramework.vue'
import { orientation as project } from '@/data/projects'
</script>

<template>
  <article>
    <header>
      <h1>{{ project.title }}</h1>
      <p>{{ project.introduction }}</p>
    </header>
    <section>
      <h2>Research questions</h2>
      <ol>
        <li v-for="question in project.questions" :key="question">{{ question }}</li>
      </ol>
    </section>
    <section class="model">
      <h2>Conceptual model</h2>
      <p>{{ project.model }}</p>
    </section>
    <CollaborationFramework />
    <section>
      <h2>Ongoing work</h2>
      <div>
        <p>{{ project.ongoing }}</p>
      </div>
    </section>
  </article>
</template>

<style scoped>
article { max-width: 820px; margin: auto; }
h1 { margin-bottom: 24px; }
header p { max-width: 72ch; }
section { display: grid; grid-template-columns: 23% 1fr; column-gap: 6%; align-items: baseline; padding-top: 32px; margin-top: 36px; border-top: 1px solid var(--line); }
ol { list-style: decimal; padding-left: 1.2em; }
li { padding-left: 6px; }
li + li { margin-top: 14px; }
@media(max-width: 760px) {
  section { display: block; }
  h2 { margin-bottom: 12px; }
}
</style>

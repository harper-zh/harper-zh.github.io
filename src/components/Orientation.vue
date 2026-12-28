<script setup>
import CollaborationFramework from './CollaborationFramework.vue'
import { orientation as project } from '@/data/projects'
</script>

<template>
  <article>
    <header>
      <p class="status">{{ project.type }}</p>
      <h1>{{ project.title }}</h1>
      <p>{{ project.introduction }}</p>
      <p>{{ project.motivation }}</p>
    </header>
    <section>
      <h2>Research questions</h2>
      <ol>
        <li v-for="question in project.questions" :key="question">{{ question }}</li>
      </ol>
    </section>
    <section class="model">
      <h2>Conceptual model</h2>
      <div>
        <p>{{ project.model }}</p>
        <p>{{ project.modelPurpose }}</p>
      </div>
    </section>
    <CollaborationFramework />
    <section>
      <h2>Design exploration</h2>
      <p>{{ project.exploration }}</p>
    </section>
  </article>
</template>

<style scoped>
article { max-width: 820px; margin: auto; }
.status { margin-bottom: 8px; font-size: .875rem; color: #505b55; }
h1 { margin-bottom: 24px; }
section { display: grid; grid-template-columns: 23% 1fr; column-gap: 6%; align-items: baseline; padding-top: 32px; margin-top: 36px; border-top: 1px solid var(--line); }
ol { list-style: decimal; padding-left: 1.2em; }
li { padding-left: 6px; }
p + p, li + li { margin-top: 14px; }
@media(max-width: 760px) {
  section { display: block; }
  h2 { margin-bottom: 12px; }
}
</style>

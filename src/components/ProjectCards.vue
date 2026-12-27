<script setup>
defineProps({ projects: { type: Array, required: true } })
</script>

<template>
  <div class="entries">
    <RouterLink v-for="project in projects" :key="project.slug" :to="'/projects/' + project.slug" class="entry">
      <div class="thumb">
        <svg v-if="project.imageViewBox" :viewBox="project.imageViewBox" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <image :href="project.image" width="1500" height="1500" />
        </svg>
        <img v-else :src="project.image" alt="" />
      </div>
      <div class="entry-copy">
        <h3>{{ project.title }}</h3>
        <p>{{ project.type }}</p>
      </div>
    </RouterLink>
  </div>
</template>

<style scoped>
.entries { display: grid; gap: 14px; }
.entry {
  display: grid;
  grid-template-columns: 26% 1fr;
  gap: 5%;
  align-items: center;
  padding: 12px 14px;
  margin: -12px -14px;
  border-radius: 4px;
  border-left: 2px solid transparent;
  transition: background 0.22s var(--ease-out), border-color 0.22s var(--ease-out);
}
.entry:hover {
  background: var(--surface-hover);
  border-left-color: var(--accent);
  text-decoration: none;
}
.thumb {
  width: 100%;
  aspect-ratio: 3/2;
  overflow: hidden;
  border-radius: 3px;
  border: 1px solid var(--line);
  background: #f4f4f3;
}
.thumb img,
.thumb svg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s var(--ease-out);
}
.thumb img[src="/dimensions.svg"] {
  object-fit: contain;
  background: #eef3eb;
}
.entry:hover .thumb img,
.entry:hover .thumb svg {
  transform: scale(1.03);
}
.entry-copy h3 {
  color: var(--accent);
}
.entry:hover .entry-copy h3 {
  text-decoration: underline;
}
p { font-size: .875rem; margin-top: 5px; }
@media(max-width:520px) {
  .entry { grid-template-columns: 30% 1fr; padding: 10px; margin: -10px; }
  .thumb { aspect-ratio: 1; }
}
</style>

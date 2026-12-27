<script setup>
import { ref } from 'vue'
import { ArrowDownTrayIcon } from '@heroicons/vue/24/outline'
import ImageLightbox from './ImageLightbox.vue'

const preview = ref(null)
const pages = [
  {
    src: '/images/cv/page-1.png',
    alt: 'Yuan Zhang’s CV, page 1: research interests, education, publications, and professional experience. Full text is available in the downloadable PDF.',
    caption: 'Curriculum Vitae — Page 1',
    lazy: false,
  },
  {
    src: '/images/cv/page-2.png',
    alt: 'Yuan Zhang’s CV, page 2: thesis and TUM research experience, technical skills, and awards. Full text is available in the downloadable PDF.',
    caption: 'Curriculum Vitae — Page 2',
    lazy: true,
  },
]
</script>

<template>
  <div class="page-stack cv-page">
    <header class="section-heading">
      <h1 class="sr-only">CV</h1>
      <span class="cv-hint">Click any page to zoom</span>
      <a class="download-pill" href="/cv.pdf" download="Yuan-Zhang-CV.pdf">
        <ArrowDownTrayIcon aria-hidden="true" />
        <span>Download PDF</span>
      </a>
    </header>
    <figure v-for="page in pages" :key="page.src">
      <button type="button" class="cv-sheet" :aria-label="`Zoom ${page.caption}`" @click="preview = page">
        <img
          :src="page.src"
          :alt="page.alt"
          width="1273"
          height="1800"
          :loading="page.lazy ? 'lazy' : undefined"
        />
      </button>
    </figure>
    <ImageLightbox
      :open="Boolean(preview)"
      :src="preview?.src || ''"
      :alt="preview?.alt || ''"
      :caption="preview?.caption || ''"
      @close="preview = null"
    />
  </div>
</template>

<style scoped>
.cv-page { max-width: 900px; margin: 0 auto; gap: 28px; }
.cv-page .section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0;
}
.cv-hint {
  font-size: 0.8125rem;
  color: #6a7570;
}
.download-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 15px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  color: var(--accent);
  font-size: 0.875rem;
  transition: border-color 0.2s var(--ease-out), background 0.2s var(--ease-out), transform 0.2s var(--ease-out);
}
.download-pill:hover {
  border-color: var(--accent);
  background: var(--accent-soft);
  text-decoration: none;
}
.download-pill svg {
  width: 17px;
  transition: transform 0.2s var(--ease-out);
}
.download-pill:hover svg {
  transform: translateY(1.5px);
}
.cv-sheet {
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 4px;
  overflow: hidden;
  background: #fff;
  box-shadow: var(--shadow-soft);
  cursor: zoom-in;
  transition: border-color 0.2s var(--ease-out), box-shadow 0.25s var(--ease-out);
}
.cv-sheet:hover {
  border-color: var(--line-strong);
  box-shadow: 0 16px 38px -16px rgba(22, 34, 30, 0.16);
}
.cv-sheet img {
  width: 100%;
  height: auto;
  display: block;
}
</style>

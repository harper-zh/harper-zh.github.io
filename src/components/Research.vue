<script setup>
import { ref } from 'vue'
import { orientation, fabricationProjects } from '@/data/projects'
import ProjectCards from './ProjectCards.vue'

const semanticReading = {
  slug: 'semantic-reading',
  title: 'Semantic Reading for Zotero',
  type: 'Open-source reading tool · 2026',
  image: '/images/semantic-reading/syntax.png',
}
const publications = [
  {
    id: 'ecaade-2025',
    venue: 'eCAADe · 2025',
    title: 'Light Redistribution in Variable 3D-Printed Thermoplastic Geometries: Automated Optics Experiments and Machine Learning',
    authors: 'Yuan Zhang, Hao Hua',
    href: 'https://doi.org/10.52842/conf.ecaade.2025.1.277',
    external: true,
    citation: 'Zhang, Y., & Hua, H. (2025). Light Redistribution in Variable 3D-Printed Thermoplastic Geometries: Automated Optics Experiments and Machine Learning. eCAADe 2025. https://doi.org/10.52842/conf.ecaade.2025.1.277',
  },
  {
    id: 'foar-2026',
    venue: 'Frontiers of Architectural Research · 2026',
    title: 'Prefabricated Lightweight Construction with Post-tensioning: A Conceptual Design Prototype of 3D-Printed Polymer Slab System',
    authors: 'Yizhuo Liu, Yuan Zhang, Hao Hua',
    href: 'https://doi.org/10.1016/j.foar.2025.11.002',
    external: true,
    citation: 'Liu, Y., Zhang, Y., & Hua, H. (2026). Prefabricated Lightweight Construction with Post-tensioning: A Conceptual Design Prototype of 3D-Printed Polymer Slab System. Frontiers of Architectural Research. https://doi.org/10.1016/j.foar.2025.11.002',
  },
  {
    id: 'vpp-manuscript',
    venue: 'Manuscript submitted to Virtual and Physical Prototyping',
    title: 'Programmable Anisotropic Transparency: Optical Characterization of 3D-Printed PCTG Panels through Automated Batch Measurement and Machine Learning',
    authors: 'Yuan Zhang, Hao Hua',
    to: '/projects/programmable-transparency',
    external: false,
    citation: 'Zhang, Y., & Hua, H. Programmable Anisotropic Transparency: Optical Characterization of 3D-Printed PCTG Panels through Automated Batch Measurement and Machine Learning (Manuscript submitted to Virtual and Physical Prototyping).',
  },
]

const copiedId = ref(null)
async function copyCitation(pub) {
  try {
    await navigator.clipboard.writeText(pub.citation)
    copiedId.value = pub.id
    setTimeout(() => {
      if (copiedId.value === pub.id) copiedId.value = null
    }, 1800)
  } catch {
    // Clipboard unavailable
  }
}
</script>

<template>
  <div class="index">

    <section>
      <h2>Human–Computer Interaction</h2>
      <ProjectCards :projects="[orientation, semanticReading]" />
    </section>
    <section>
      <h2>Computational Design &amp; Digital Fabrication</h2>
      <ProjectCards :projects="fabricationProjects" />
    </section>
    <section aria-labelledby="publications-title">
      <h2 id="publications-title">Publications &amp; manuscripts</h2>
      <ol class="publication-list">
        <li v-for="pub in publications" :key="pub.id" class="pub-item">
          <p class="eyebrow">{{ pub.venue }}</p>
          <h3>
            <a v-if="pub.external" :href="pub.href" target="_blank" rel="noopener">{{ pub.title }}</a>
            <RouterLink v-else :to="pub.to">{{ pub.title }}</RouterLink>
          </h3>
          <div class="pub-meta">
            <p class="muted">{{ pub.authors }}</p>
            <button type="button" class="cite-btn" @click="copyCitation(pub)">
              {{ copiedId === pub.id ? 'Copied ✓' : 'Copy citation' }}
            </button>
          </div>
        </li>
      </ol>
    </section>
  </div>
</template>

<style scoped>
.index { max-width: 960px; margin: auto; }
section { display: grid; grid-template-columns: 23% 1fr; gap: 6%; }
section + section { border-top: 1px solid var(--line); margin-top: 36px; padding-top: 36px; }
h2 { text-wrap: balance; }
.publication-list { margin: 0; }
.publication-list .pub-item {
  border: 0;
  padding: 12px 14px;
  margin: 0 -14px;
  border-radius: 4px;
  border-left: 2px solid transparent;
  transition: background 0.22s var(--ease-out), border-color 0.22s var(--ease-out);
}
.publication-list .pub-item:hover {
  background: var(--surface-hover);
  border-left-color: var(--accent);
}
.pub-item + .pub-item { margin-top: 16px; }
h3 a { color: var(--accent); }
.publication-list .eyebrow { color: #44504b; }
.pub-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin-top: 4px;
}
.cite-btn {
  background: transparent;
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 2px 10px;
  font-size: 0.75rem;
  color: #505b55;
  opacity: 0.78;
  transition: opacity 0.2s var(--ease-out), border-color 0.2s var(--ease-out), color 0.2s var(--ease-out), background 0.2s var(--ease-out);
}
.pub-item:hover .cite-btn,
.cite-btn:focus-visible {
  opacity: 1;
}
.cite-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-soft);
}
@media(max-width:760px) {
  section { display: block; }
  h2 { margin-bottom: 22px; }
  .publication-list .pub-item { padding: 10px; margin: 0 -10px; }
}
</style>

<script setup>
import OrientationCard from './OrientationCard.vue'
import ProjectCards from './ProjectCards.vue'
</script>
<template>
  <div class="page-stack">
    <header class="page-intro"><h1 class="section-size-title">Projects and Publications</h1></header>
    <section>
      <h2 class="section-heading">Human–Computer Interaction</h2>
      <OrientationCard />
    </section>
    <section>
      <h2 class="section-heading">Computational Design &amp; Digital Fabrication</h2>
      <ProjectCards minimal />
    </section>
    <section aria-labelledby="publications-title">
      <h2 id="publications-title">Publications &amp; manuscripts</h2>
      <ol class="publication-list">
        <li><p class="eyebrow">eCAADe · 2025</p><h3><a href="https://doi.org/10.52842/conf.ecaade.2025.1.277" target="_blank" rel="noopener">Light Redistribution in Variable 3D-Printed Thermoplastic Geometries: Automated Optics Experiments and Machine Learning</a></h3><p class="muted">Yuan Zhang, Hao Hua</p></li>
        <li><p class="eyebrow">Frontiers of Architectural Research · 2026</p><h3><a href="https://doi.org/10.1016/j.foar.2025.11.002" target="_blank" rel="noopener">Prefabricated Lightweight Construction with Post-tensioning: A Conceptual Design Prototype of 3D-Printed Polymer Slab System</a></h3><p class="muted">Yizhuo Liu, Yuan Zhang, Hao Hua</p></li>
        <li><p class="eyebrow">Manuscript submitted to Virtual and Physical Prototyping · Project overview</p><h3><RouterLink to="/projects/programmable-transparency">Programmable Anisotropic Transparency: Optical Characterization of 3D-Printed PCTG Panels through Automated Batch Measurement and Machine Learning</RouterLink></h3><p class="muted">Yuan Zhang, Hao Hua</p></li>
      </ol>
    </section>
  </div>
</template>

<style scoped>
.page-intro, .publication-list h3 { max-width: none; }
.publication-list h3 a { text-decoration: underline; text-decoration-color: #bbb; text-underline-offset: 4px; }
.publication-list h3 a:hover { text-decoration-color: currentColor; }
</style>

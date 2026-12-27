<script setup>
import GalleryControls from './GalleryControls.vue'
import { ref } from 'vue'
const projects = [
  {
    title: '3D-Printed Urban Furniture for Dingshu Town',
    contribution: 'I developed path-planning programs and robotic motion simulations, generating 45 programs. I also tuned printing parameters and oversaw on-site printing, including color and final product quality.',
    outcome: 'The project produced 15 large-scale furniture pieces, each 3.6 m long.',
    images: ['dingshu.png'],
    captions: ['Printed urban furniture for Dingshu Town.'],
  },
  {
    title: 'Traditional Roofs through 3D Lattice Printing',
    contribution: 'I calibrated nozzle height, bead overlap, travel speed, cooling intervals, and corner deceleration for stable lattice deposition.',
    outcome: 'I iterated path sequencing and support strategies to reduce sagging and improve edge accuracy.',
    images: ['roof1.jpg', 'roof2.jpg', 'roof3.jpg'],
    captions: ['Lattice-printed roof reconstruction.', 'Roof geometry and printed lattice detail.', 'Roof fabrication detail.'],
  },
  {
    title: 'Floral-Inspired 3D-Printed Pavilion',
    contribution: 'I led print-parameter debugging across segment scales, balancing extrusion flow, layer time, and wall-thickness consistency.',
    outcome: 'The work focused on maintaining curvature quality during fabrication.',
    images: ['flo1.jpg', 'flo2.png', 'flo3.png', 'flo4.jpg'],
    captions: ['Floral-inspired pavilion.', 'Pavilion geometry and fabrication.', 'Printed pavilion detail.', 'Pavilion detail.'],
  },
]
const activeImages = ref(projects.map(() => 0))
function step(index, delta) {
  activeImages.value[index] = (activeImages.value[index] + delta + projects[index].images.length) % projects[index].images.length
}
</script>
<template>
  <article class="project-page">
    <header class="project-header">
      <h1>Robotic Fabrication in Practice</h1>
      <p class="project-subtitle">Technical contributions in path planning, motion simulation, and process calibration.</p>
    </header>
    <section v-for="(project, index) in projects" :key="project.title" class="project-section fabrication-section">
      <h2>{{ project.title }}</h2>
      <div class="contribution-row">
        <div><p>{{ project.contribution }}</p><p class="muted">{{ project.outcome }}</p></div>
        <figure>
          <img :src="'/images/' + project.images[activeImages[index]]" :alt="project.captions[activeImages[index]]" loading="lazy" />
          <GalleryControls v-if="project.images.length > 1" class="image-pager"
            :index="activeImages[index]" :count="project.images.length" :label="project.title"
            @step="step(index, $event)" />
        </figure>
      </div>
    </section>
  </article>
</template>

<style scoped>
.image-pager { margin-top: 14px; }
</style>

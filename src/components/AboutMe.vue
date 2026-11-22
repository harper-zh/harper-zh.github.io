<script setup>
import 'primeicons/primeicons.css'
import ProjectCards from './ProjectCards.vue'
const fabrication = import.meta.env.MODE === 'fabrication'
</script>
<template>
  <div class="page-stack">
    <section class="home-intro" :class="{ 'fabrication-intro': fabrication }" aria-labelledby="intro-title">
      <img class="portrait" :src="'/images/avatar.jpg'" alt="Yuan Zhang" />
      <div>
        <h1 id="intro-title">Hi, I’m Yuan Zhang.</h1>
        <template v-if="fabrication">
          <div id="research-interests" class="intro-narrative">
            <p class="intro-copy">I'm interested in the relationship between designing and making, particularly how computational tools can support their continuous interaction.</p>
            <p>In digital fabrication, making is not simply the execution of a predefined design. Material behavior, machine constraints, and unexpected outcomes often call for observation, judgment, and adjustment. I see these moments not merely as problems to solve, but as opportunities to reconsider and develop the design itself.</p>
            <p>My research interest lies in <strong>interactive design and fabrication systems</strong> that connect digital design with physical making—enabling designers to intervene during fabrication, learn from physical feedback, and carry those insights into subsequent design iterations.</p>
            <p class="muted">I hold a Master of Architecture from Southeast University and currently work as a Spatial Algorithm Engineer developing AI-driven interior design tools. My background spans computational design, robotic fabrication, and data-driven modeling.</p>
          </div>
          <p class="application-note"><em>Seeking PhD opportunities for Fall 2027 and Spring 2028.</em></p>
        </template>
        <template v-else>
          <p class="intro-copy">I work with computational design, robotic fabrication, and machine learning.</p>
          <p class="muted">I hold a Master of Architecture from Southeast University and currently work as a Spatial Algorithm Engineer developing AI-driven interior design tools.</p>
          <p class="application-note">Seeking PhD opportunities for Fall 2027.</p>
        </template>
        <div class="inline-links contact-icons">
          <a href="mailto:31415926harper@gmail.com" aria-label="Email Yuan Zhang" title="Email"><i class="pi pi-envelope" aria-hidden="true"></i></a>
          <a href="https://www.linkedin.com/in/yuan-zhang-769104306" target="_blank" rel="noopener" aria-label="Yuan Zhang on LinkedIn" title="LinkedIn"><i class="pi pi-linkedin" aria-hidden="true"></i></a>
        </div>
      </div>
    </section>
    <section v-if="!fabrication" aria-labelledby="home-interests">
      <div class="section-heading"><h2 id="home-interests">Research interests</h2></div>
      <div class="interest-grid">
        <div><h3>Human–AI Collaborative Design</h3><p class="muted">Reflective, iterative co-design with attention to changing intentions, shared initiative, and human agency.</p></div>
        <div><h3>Interactive Design &amp; Fabrication</h3><p class="muted">Connecting fabrication-aware design, human intervention during making, and feedback from physical testing.</p></div>
      </div>
    </section>
    <section aria-labelledby="selected-projects">
      <div class="section-heading"><h2 id="selected-projects">Selected projects</h2><RouterLink class="text-link" to="/projects">All projects &amp; publications →</RouterLink></div>
      <ProjectCards minimal />
    </section>
  </div>
</template>

<style scoped>
.fabrication-intro { align-items: start; }
.intro-narrative { max-width: 720px; font-size: 1rem; line-height: 1.75; }
.intro-narrative .intro-copy { max-width: none; margin: 16px 0 20px; }
.intro-narrative p + p { margin-top: 18px; }
.intro-narrative .muted { max-width: none; }
.fabrication-intro .application-note { font-size: .875rem; margin-top: 22px; }
</style>

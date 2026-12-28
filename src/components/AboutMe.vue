<script setup>
import { orientation as project } from '@/data/projects'
import { EnvelopeIcon } from '@heroicons/vue/24/outline'
</script>

<template>
  <div class="home">
    <header>
      <div class="portrait-frame">
        <img src="/images/previews/avatar-480.webp" fetchpriority="high" alt="Yuan Zhang" />
      </div>
      <div>
        <h1>Hi, I’m Yuan Zhang.</h1>
        <p>My research interests lie in human–computer interaction, particularly in how people and AI can think and create together. I’m interested in designing interactive systems that support people in developing their own ideas and actively shaping the creative process, while preserving human agency as AI takes on an increasingly active role.</p>
        <p class="availability">
          <span class="status-dot" aria-hidden="true" />
          Seeking PhD opportunities for Fall 2027 or Spring 2028.
        </p>
        <div class="contact-row" aria-label="Contact">
          <a class="icon-button" href="mailto:31415926harper@gmail.com" aria-label="Email Yuan Zhang" title="Email">
            <EnvelopeIcon aria-hidden="true" />
          </a>
          <a class="icon-button" href="https://www.linkedin.com/in/yuan-zhang-769104306" target="_blank" rel="noopener" aria-label="Yuan Zhang on LinkedIn" title="LinkedIn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
        </div>
      </div>
    </header>

    <section id="research-interests">
      <h2>Research interests</h2>
      <p>Human–AI Collaboration · Creativity Support Tools · Design Cognition · Interactive Systems</p>
    </section>

    <section>
      <h2>Current research</h2>
      <RouterLink :to="project.path" class="editorial-row">
        <h3>{{ project.title }}</h3>
        <p>I’m investigating how people maintain a sense of direction and shared understanding during extended collaboration with AI. I’m particularly interested in what aspects of an evolving collaboration should be made visible to people, and how people can interact with these representations to reflect on and steer their work.</p>
      </RouterLink>
    </section>

    <section>
      <h2><RouterLink to="/design" class="heading-link">Design archive</RouterLink></h2>
      <p>Architectural design and sketching have shaped how I think. Both taught me to observe how people behave, how their surroundings influence what they do, and how they reshape those surroundings in turn. I’ve also learned that ideas often take shape in the act of making.</p>
    </section>
  </div>
</template>

<style scoped>
.home { max-width: 960px; margin: auto; }
header, section { display: grid; grid-template-columns: 23% 1fr; gap: 6%; align-items: baseline; padding: 38px 0; }
header { align-items: center; padding: 56px 0; }

.portrait-frame {
  width: 100%;
  max-width: 178px;
  aspect-ratio: 4/5;
  overflow: hidden;
  border-radius: 4px;
  border: 1px solid var(--line);
  background: var(--color-background-mute);
}
.portrait-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1);
  transition: filter 0.45s var(--ease-out), transform 0.55s var(--ease-out);
}
.portrait-frame:hover img {
  filter: grayscale(0);
  transform: scale(1.025);
}

section { border-top: 1px solid var(--line); }
p { max-width: 62ch; }
h1 { margin-bottom: 18px; }
h3 { margin-bottom: 8px; }

.availability {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 18px;
  color: #16221e;
  font-weight: 700;
}
.status-dot {
  position: relative;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
}
.status-dot::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 1px solid var(--accent);
  opacity: 0;
  animation: pulse-ring 2.8s var(--ease-out) infinite;
}
@keyframes pulse-ring {
  0% { transform: scale(0.7); opacity: 0.6; }
  75%, 100% { transform: scale(1.9); opacity: 0; }
}

.contact-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 16px;
}
.contact-row .icon-button {
  width: 38px;
  height: 38px;
  transition: background 0.2s var(--ease-out), border-color 0.2s var(--ease-out), transform 0.2s var(--ease-out);
}
.contact-row .icon-button:hover {
  transform: translateY(-1px);
  text-decoration: none;
}
.contact-row .icon-button svg {
  width: 17px;
  height: 17px;
}

.editorial-row {
  display: block;
  padding: 12px 16px;
  margin: -12px -16px;
  border-radius: 4px;
  border-left: 2px solid transparent;
  transition: background 0.22s var(--ease-out), border-color 0.22s var(--ease-out);
}
.editorial-row:hover {
  background: var(--surface-hover);
  border-left-color: var(--accent);
  text-decoration: none;
}
.editorial-row h3 {
  color: var(--accent);
  transition: color 0.2s var(--ease-out);
}
.editorial-row:hover h3 {
  text-decoration: underline;
}

.heading-link {
  color: var(--accent);
}
.heading-link:hover {
  text-decoration: underline;
}

@media(max-width: 740px) {
  header, section { display: block; padding: 28px 0; }
  .portrait-frame { width: 96px; margin-bottom: 20px; }
  h2 { margin-bottom: 14px; }
  .editorial-row { padding: 10px 12px; margin: -10px -12px; }
}
</style>

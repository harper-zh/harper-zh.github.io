<script setup>
import OrientationCard from './OrientationCard.vue'
</script>

<template>
  <div class="fabrication-home">
    <section class="hero" aria-labelledby="intro-title">
      <img class="photo" src="/images/avatar.jpg" alt="Portrait of Yuan Zhang" />
      <div>
        <h1 id="intro-title">Hi, I’m Yuan Zhang.</h1>
        <p class="lead">My research interests lie in human–computer interaction, particularly in how people and AI can think and create together.</p>
        <p class="meta">I am interested in designing interactive systems that support people in developing their own ideas and shaping the creative process, while preserving their agency as AI takes on a more active role in their work.</p>
        <div class="actions">
          <span class="status">Seeking PhD · Fall 2027 / Spring 2028</span>
          <div class="icons">
            <a href="mailto:31415926harper@gmail.com" aria-label="Email Yuan Zhang" title="Email"><i
                class="pi pi-envelope" aria-hidden="true"></i></a>
            <a href="https://www.linkedin.com/in/yuan-zhang-769104306" target="_blank" rel="noopener"
              aria-label="Yuan Zhang on LinkedIn" title="LinkedIn"><i class="pi pi-linkedin" aria-hidden="true"></i></a>
          </div>
        </div>
      </div>
    </section>

    <section id="research-interests" aria-labelledby="home-interests">
      <div class="section-head">
        <h2 id="home-interests">Research interests</h2>
      </div>
      <div class="pillars">
        <article class="pillar">
          <h3>Evolving intent</h3>
          <p>How can tools help people articulate and revise their goals as they explore alternatives?</p>
        </article>
        <article class="pillar">
          <h3>Shared understanding</h3>
          <p>How can people recognize when an AI system has interpreted their intentions differently and resolve the mismatch?</p>
        </article>
        <article class="pillar">
          <h3>Interactive representations</h3>
          <p>How can people use visual representations to compare alternatives, revisit decisions, and change the course of their work?</p>
        </article>
      </div>
    </section>

    <section class="additional">
      <h2>Current research</h2>
      <OrientationCard home />
    </section>

    <section class="additional">
      <h2>Design background</h2>
      <p>My background in architecture continues to shape how I approach human–computer interaction. Through sketching and spatial design, I learned to pay attention to how people perceive, inhabit, and transform their environments. I also came to understand design as a way of thinking, where ideas emerge and evolve through the act of making.</p>
      <p>These experiences inform how I think about interactive systems today, particularly how the environments and tools we create shape the ways people think and work.</p>
      <div class="gallery" role="group" aria-label="Exploring Spatial Experiences">
        <a href="/images/rendering.jpg"><img loading="lazy" src="/images/renderings.png" alt="Visual Architecture" /></a>
        <a href="/images/house.png"><img loading="lazy" src="/images/houses.png" alt="Social Rental Housing Design" /></a>
        <a href="/images/city1.jpg"><img loading="lazy" src="/images/city1s.jpg" alt="Zhong Lanli Historic District Design with Cheng Jiangwen" /></a>
        <a href="/images/virtual.png"><img loading="lazy" src="/images/virtuals.png" alt="Virtual Space" /></a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.fabrication-home {
  line-height: 1.6;
}

.hero {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  gap: 44px;
  padding: 48px 0 56px;
  align-items: start;
}

.photo {
  width: 200px;
  height: 250px;
  border-radius: 3px;
  object-fit: cover;
}

.hero h1 {
  margin: 0 0 12px;
  font-size: 30px;
  line-height: 1.2;
  letter-spacing: -.01em;
}

.lead,
.meta {
  font-size: 14px;
  line-height: 1.6;
}

.lead {
  margin: 0 0 14px;
}

.meta {
  margin: 0 0 20px;
  color: #505050;
}

.actions {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 700;
  color: #286942;
  background: #eef6f1;
  border: 1px solid #cfe5d8;
  border-radius: 999px;
  padding: 5px 13px 5px 11px;
}

.status::before {
  content: '';
  flex-shrink: 0;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #286942;
  animation: pulse 2.4s infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(47, 125, 79, .45);
  }

  70% {
    box-shadow: 0 0 0 7px rgba(47, 125, 79, 0);
  }

  100% {
    box-shadow: 0 0 0 0 rgba(47, 125, 79, 0);
  }
}

.icons {
  display: flex;
  gap: 10px;
}

.icons a {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 4px;
  font-size: 15px;
}

.icons a:hover {
  background: #f0f0f0;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 16px;
}

.section-head h2 {
  font-size: 17px;
}

.section-head a {
  font-size: 12.5px;
}

.section-head a:hover {
  color: #666;
}

.pillars {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.pillar {
  background: #f8f8f6;
  border: 1px solid #e6e6e6;
  border-radius: 4px;
  padding: 20px 20px 22px;
}

.pillar h3 {
  margin: 0 0 8px;
  font-size: 16px;
}

.pillar p {
  font-size: 13.5px;
  color: #666;
  line-height: 1.6;
}

.additional { margin-top: 48px; }
.additional h2 { font-size: 17px; margin-bottom: 16px; }
.additional > p { max-width: 80ch; margin-bottom: 16px; }
.gallery { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 24px; }
.gallery img { width: 100%; aspect-ratio: 4/3; object-fit: cover; }

@media (max-width: 900px) {
  .pillars { grid-template-columns: 1fr; }
  .gallery { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 760px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 24px;
    padding: 32px 0 40px;
    align-items: start;
  }

  .photo {
    width: 132px;
    height: 165px;
  }

  .hero h1 {
    font-size: 26px;
  }

  .pillars {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .section-head {
    flex-wrap: wrap;
    gap: 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .status::before {
    animation: none;
  }
}
</style>

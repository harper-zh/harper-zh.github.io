<script setup>
import 'primeicons/primeicons.css'
</script>

<template>
  <div class="fabrication-home">
    <section class="hero" aria-labelledby="intro-title">
      <img class="photo" src="/images/avatar.jpg" alt="Portrait of Yuan Zhang" />
      <div>
        <h1 id="intro-title">Hi, I’m Yuan Zhang.</h1>
        <p class="lead">I’m interested in how computational tools can support the continuous interaction between
          designing and making.</p>
        <p class="sub">In digital fabrication, making is not simply the execution of a predefined design. Material
          behavior, fabrication constraints, and unexpected outcomes often require designers to observe, evaluate, and
          adjust their work. I’m interested in how interactive systems can help designers understand these outcomes,
          identify what needs to change, and use feedback from fabrication to inform further design decisions.</p>
        <p class="meta">Spatial Algorithm Engineer, building AI-driven interior design tools<br />Background in
          computational design, robotic fabrication, and machine learning</p>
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
          <h3>Observe</h3>
          <p>Material behavior, fabrication constraints, and unexpected outcomes during fabrication.</p>
        </article>
        <article class="pillar">
          <h3>Intervene</h3>
          <p>Adjusting the design while making is underway, rather than after the fact.</p>
        </article>
        <article class="pillar">
          <h3>Learn</h3>
          <p>Feeding physical feedback back into the next round of design.</p>
        </article>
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
.sub,
.meta {
  font-size: 14px;
  line-height: 1.6;
}

.lead {
  margin: 0 0 14px;
}

.sub {
  margin: 0 0 18px;
  color: #666;
}

.sub strong {
  color: #1a1a1a;
  font-weight: 700;
}

.meta {
  margin: 0 0 20px;
  color: #8a8a8a;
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
  color: #2f7d4f;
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
  background: #2f7d4f;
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

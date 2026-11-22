<template>
  <div class="page-stack cv-page">
    <header class="section-heading">
      <h1 class="section-size-title">CV</h1>
      <a class="text-link" href="/cv.pdf" download="Yuan-Zhang-CV.pdf">Download PDF ↓</a>
    </header>
    <figure>
      <img :src="'/images/cv/page-1.png'" alt="Yuan Zhang’s CV, page 1: research interests, education, publications, and professional experience. Full text is available in the downloadable PDF." width="1273" height="1800" />
      <figcaption>Page 1 of 2</figcaption>
    </figure>
    <figure>
      <img :src="'/images/cv/page-2.png'" alt="Yuan Zhang’s CV, page 2: thesis and TUM research experience, technical skills, and awards. Full text is available in the downloadable PDF." width="1273" height="1800" loading="lazy" />
      <figcaption>Page 2 of 2</figcaption>
    </figure>
  </div>
</template>

<style scoped>
.cv-page { max-width: 900px; margin: 0 auto; gap: 28px; }
.cv-page .section-heading { margin: 0; }
.cv-page img { width: 100%; height: auto; border: 1px solid var(--line); }
.cv-page figcaption { text-align: center; }
</style>

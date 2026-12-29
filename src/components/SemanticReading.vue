<script setup>
import { ref } from 'vue'
const repo = 'https://github.com/harper-zh/semantic-reading'
const modes = [
  { id: 'original', name: 'Original', text: 'Read the PDF as it appears on the page. In the first sentence, try finding the main claim before switching views.' },
  { id: 'phrase', name: 'Phrase', text: 'Alternating colors group words that belong together. Read “the sample is small” as one unit, then move to “the researchers found a clear difference.”' },
  { id: 'syntax', name: 'Syntax', text: 'Follow the sentence structure. Orange marks “Although,” the word that signals a contrast. The highlighted main clause tells you what the researchers found.' },
]
const selected = ref(modes[1])
</script>

<template>
  <article>
    <RouterLink class="text-link" to="/#projects">← Projects</RouterLink>
    <h1>Semantic Reading for Zotero</h1>
    <p>When I read papers in English, my second language, I often get halfway through a sentence and have to go back to find the main point. I built Semantic Reading to help me see how the parts of a sentence fit together, right inside Zotero’s PDF reader.</p>
    <section>
      <h2>One passage, three views</h2>
      <p>Switch between views to see how color changes the way you follow the same words. The text and layout stay in place.</p>
      <div class="modes" role="group" aria-label="Reading mode">
        <button v-for="mode in modes" :key="mode.id" :aria-pressed="mode.id === selected.id"
          @click="selected = mode">{{ mode.name }}</button>
      </div>
      <figure>
        <a :href="'/images/semantic-reading/' + selected.id + '.png'" target="_blank" rel="noopener">
          <img :src="'/images/semantic-reading/' + selected.id + '.png'" width="1464" height="336"
            :alt="selected.name + ' view. Although the sample is small, the researchers found a clear difference. Open full size.'">
        </a>
        <figcaption aria-live="polite">{{ selected.text }}</figcaption>
      </figure>
    </section>
    <section>
      <h2>Install in Zotero</h2>
      <p>Download the .xpi file, open Zotero’s Plugins window, and choose “Install Plugin From File…” from the gear menu. Select the downloaded file.</p>
      <div class="links">
        <a :href="repo + '/releases/latest/download/Semantic-Reading.xpi'">Download plugin (.xpi) ↓</a>
        <a :href="repo">GitHub ↗</a>
        <a :href="repo + '/releases'">Releases ↗</a>
      </div>
    </section>
  </article>
</template>

<style scoped>
article { max-width: 840px; margin: auto; }
h1 { margin: 28px 0 18px; }
h2 { margin-bottom: 12px; }
p { max-width: 72ch; }
section { margin-top: 36px; padding-top: 28px; border-top: 1px solid var(--line); }
.modes, .links { display: flex; flex-wrap: wrap; gap: 18px; margin-top: 22px; color: var(--accent); }
button { background: none; padding: 6px 0; font: inherit; color: inherit; cursor: pointer; border: none; border-bottom: 2px solid transparent; }
button[aria-pressed=true], button:hover { border-color: currentColor; }
figure { margin: 16px 0 0; }
img { display: block; width: 100%; height: auto; border: 1px solid var(--line); }
figcaption { margin-top: 14px; min-height: 3.3em; }
</style>

<script setup>
import GalleryControls from './GalleryControls.vue'
import ImageLightbox from './ImageLightbox.vue'
import { computed, onMounted, onUnmounted, ref } from 'vue'

const works = [
  { file: 'school.png', title: 'Primary School Design', partner: 'Wang Ziqi' },
  { file: 'city1.jpg', title: 'Zhong Lanli Historic District Design', partner: 'Cheng Jiangwen' },
  { file: 'house.png', title: 'Social Rental Housing Design' },
  { file: 'pav.png', title: 'Computational Design and Fabrication', partner: 'Kong Xingqi' },
]
function preview(file, width) {
  return '/images/previews/' + file.split('.')[0] + '-' + width + '.webp'
}
const index = ref(0)
const lightboxOpen = ref(false)
const current = computed(() => works[index.value])
const sources = computed(() => [480, 960, 1920]
  .map(width => preview(current.value.file, width) + ' ' + width + 'w').join(', '))

function step(delta) {
  index.value = (index.value + delta + works.length) % works.length
}
function navigate(event) {
  if (lightboxOpen.value) return
  if (event.altKey || event.metaKey || event.ctrlKey) return
  if (event.key === 'ArrowLeft') step(-1)
  if (event.key === 'ArrowRight') step(1)
}
let start
function swipe(event) {
  const touch = event.changedTouches[0]
  const dx = touch.clientX - start.clientX
  if (Math.abs(dx) > Math.max(48, Math.abs(touch.clientY - start.clientY))) step(dx < 0 ? 1 : -1)
}
onMounted(() => window.addEventListener('keydown', navigate))
onUnmounted(() => window.removeEventListener('keydown', navigate))
</script>

<template>
  <section class="archive" aria-label="Design archive" aria-roledescription="carousel">
    <header class="archive-header">
      <h1>Design archive</h1>
      <p class="muted">Selected architectural projects and computational design works.</p>
    </header>

    <figure class="viewer">
      <div
        class="stage"
        @touchstart.passive="start = $event.touches[0]"
        @touchend.passive="swipe"
      >
        <Transition name="slide-fade" mode="out-in">
          <button
            :key="current.file"
            type="button"
            class="image-trigger"
            :aria-label="`Zoom ${current.title}`"
            @click="lightboxOpen = true"
          >
            <img
              :src="preview(current.file, 960)"
              :srcset="sources"
              sizes="(max-width: 1090px) 88vw, 960px"
              width="1920" :height="current.file === 'city1.jpg' ? 982 : 960"
              fetchpriority="high" :alt="current.title"
            />
          </button>
        </Transition>
      </div>

      <div class="viewer-bar">
        <figcaption aria-live="polite" aria-atomic="true">
          <span class="work-title">{{ current.title }}</span>
          <span v-if="current.partner" class="work-partner">With {{ current.partner }}</span>
        </figcaption>
        <GalleryControls :index="index" :count="works.length" label="Design archive" @step="step" />
      </div>
    </figure>

    <div class="thumbs" role="group" aria-label="Select work">
      <button
        v-for="(work, i) in works"
        :key="work.file"
        type="button"
        class="thumb-btn"
        :class="{ active: i === index }"
        :aria-label="`Show ${work.title}`"
        :aria-pressed="i === index"
        @click="index = i"
      >
        <img :src="preview(work.file, 480)" alt="" loading="lazy" decoding="async" />
        <span class="thumb-label">{{ work.title }}</span>
      </button>
    </div>

    <p class="archive-note">
      Sketches and daily drawings are archived on
      <a
        href="https://www.xiaohongshu.com/user/profile/5fe15f78000000000101c1a9"
        target="_blank"
        rel="noopener noreferrer"
        class="text-link"
      >Xiaohongshu</a>.
    </p>

    <ImageLightbox
      :open="lightboxOpen"
      :preview="preview(current.file, 960)"
      :src="'/images/' + current.file"
      :alt="current.title"
      :caption="current.partner ? `${current.title} · With ${current.partner}` : current.title"
      @close="lightboxOpen = false"
    />
  </section>
</template>

<style scoped>
.archive {
  max-width: 960px;
  margin: auto;
}
.archive-header {
  padding-bottom: 24px;
  border-bottom: 1px solid var(--line);
  margin-bottom: 32px;
}
.archive-header h1 {
  margin-bottom: 8px;
}
.viewer {
  margin: 0;
}
.stage {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: clamp(280px, 52dvh, 560px);
}
.image-trigger {
  display: inline-block;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: zoom-in;
  line-height: 0;
}
.image-trigger img {
  display: block;
  max-width: 100%;
  max-height: clamp(280px, 60dvh, 620px);
  width: auto;
  height: auto;
  border-radius: 3px;
  border: 1px solid var(--line);
  box-shadow: var(--shadow-soft);
  transition: border-color 0.2s var(--ease-out);
}
.image-trigger:hover img {
  border-color: var(--line-strong);
}

.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: opacity 0.2s var(--ease-out), transform 0.2s var(--ease-out);
}
.slide-fade-enter-from { opacity: 0; transform: scale(0.99); }
.slide-fade-leave-to { opacity: 0; transform: scale(1.01); }

.viewer-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px 24px;
  margin-top: 22px;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--line);
}
figcaption {
  margin: 0;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px 14px;
}
.work-title {
  font-size: 1.0625rem;
  color: #16221e;
}
.work-partner {
  font-size: 0.875rem;
  color: #505b55;
}

.thumbs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-top: 20px;
}
.thumb-btn {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0;
  border: 0;
  background: transparent;
  text-align: left;
  opacity: 0.52;
  transition: opacity 0.2s var(--ease-out);
}
.thumb-btn:hover,
.thumb-btn.active {
  opacity: 1;
}
.thumb-btn img {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  border-radius: 3px;
  border: 1px solid var(--line);
  transition: border-color 0.2s var(--ease-out);
}
.thumb-btn.active img {
  border-color: var(--accent);
}
.thumb-label {
  font-size: 0.8125rem;
  line-height: 1.35;
  color: #44504b;
}
.thumb-btn.active .thumb-label {
  color: #16221e;
}

.archive-note {
  margin-top: 36px;
  padding-top: 22px;
  border-top: 1px solid var(--line);
  font-size: 0.875rem;
  color: #505b55;
}

@media(max-width: 640px) {
  .viewer-bar {
    flex-direction: column;
    align-items: flex-start;
  }
  .thumbs {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  .stage {
    min-height: 220px;
  }
}
</style>

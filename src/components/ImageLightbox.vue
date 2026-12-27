<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { XMarkIcon } from '@heroicons/vue/24/outline'

const props = defineProps({
  open: { type: Boolean, required: true },
  preview: { type: String, default: '' },
  src: { type: String, default: '' },
  alt: { type: String, default: '' },
  caption: { type: String, default: '' },
})
const emit = defineEmits(['close'])
const ready = ref(false)

function onKey(event) {
  if (props.open && event.key === 'Escape') {
    emit('close')
  }
}

watch(() => props.open, (isOpen) => {
  if (isOpen) ready.value = false
  document.body.style.overflow = isOpen ? 'hidden' : ''
})

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="lightbox">
      <div
        v-if="open"
        class="lightbox-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="caption || alt || 'Image preview'"
        @click.self="emit('close')"
      >
        <button
          type="button"
          class="lightbox-close"
          aria-label="Close image preview"
          @click="emit('close')"
        >
          <XMarkIcon aria-hidden="true" />
        </button>
        <figure class="lightbox-frame" @click.self="emit('close')">
          <img v-if="preview && !ready" :src="preview" :alt="alt" />
          <img v-show="!preview || ready" :src="src" :alt="alt" @load="ready = true" />
          <figcaption v-if="caption">{{ caption }}</figcaption>
        </figure>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(248, 249, 247, 0.92);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(20px, 4vw, 48px);
}
.lightbox-close {
  position: fixed;
  top: 20px;
  right: 24px;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid var(--line-strong);
  background: #fcfcfa;
  color: #16221e;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s var(--ease-out), color 0.2s var(--ease-out), background 0.2s var(--ease-out), transform 0.2s var(--ease-out);
}
.lightbox-close svg {
  width: 20px;
  height: 20px;
}
.lightbox-close:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-soft);
  transform: scale(1.05);
}
.lightbox-frame {
  max-width: min(92vw, 1280px);
  max-height: 90dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}
.lightbox-frame img {
  max-width: 100%;
  max-height: calc(90dvh - 54px);
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 4px;
  box-shadow: 0 20px 50px -20px rgba(22, 34, 30, 0.22);
}
.lightbox-frame figcaption {
  margin: 0;
  color: #44504b;
  font-size: 0.9375rem;
  text-align: center;
}
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.22s var(--ease-out);
}
.lightbox-enter-active .lightbox-frame,
.lightbox-leave-active .lightbox-frame {
  transition: transform 0.22s var(--ease-out);
}
.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}
.lightbox-enter-from .lightbox-frame,
.lightbox-leave-to .lightbox-frame {
  transform: scale(0.97);
}
</style>

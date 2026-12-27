<script setup>
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'

defineProps({
  index: { type: Number, required: true },
  count: { type: Number, required: true },
  label: { type: String, required: true },
})
defineEmits(['step'])
</script>

<template>
  <div class="pager" role="group" :aria-label="label">
    <button class="icon-button" type="button" aria-label="Previous image" @click="$emit('step', -1)">
      <ChevronLeftIcon aria-hidden="true" />
    </button>
    <span aria-live="polite" aria-atomic="true">{{ index + 1 }} / {{ count }}</span>
    <button class="icon-button" type="button" aria-label="Next image" @click="$emit('step', 1)">
      <ChevronRightIcon aria-hidden="true" />
    </button>
  </div>
</template>

<style scoped>
.pager { display: inline-flex; align-items: center; gap: 12px; }
span { color: #48534e; font-size: .875rem; font-variant-numeric: tabular-nums; }
</style>

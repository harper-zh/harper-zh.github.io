<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { ArrowPathIcon, PauseIcon, XMarkIcon } from '@heroicons/vue/24/outline'

const groups = [
  { title: 'Intent', items: ['Goal', 'Requirement', 'Constraint'],
    fields: ['Goal · Requirement · Constraint · Preference · Rationale'] },
  { title: 'Understanding & Commitment', items: ['Assumption', 'Stance', 'Uncertainty'],
    fields: ['Interpretation · Self-report · Assumption · Uncertainty · Explanation', 'Holder · Target · Stance · Scope · Condition · Rationale'] },
  { title: 'Task State', items: ['Task', 'Focus', 'Issue'], fields: ['Issue · Task · Focus'] },
]
// Each digit is a revision number. Zero means the item is not yet present.
const steps = [
  { versions: ['110','100','110'], note: 'The collaboration begins with a first draft.', detail: 'Initial version.' },
  { versions: ['121','110','120'], note: 'The requirement changes before the draft does.', detail: 'The requirement changed, but the artifact has not been revised.' },
  { versions: ['121','110','220'], note: 'The revised requirement and new constraint shape the next draft.', detail: 'The new draft incorporates the revised requirement and the added constraint.' },
  { versions: ['221','211','221'], note: 'Reviewing the draft prompts a new issue and a revision to the goal.', detail: 'Reviewing the draft changes the collaboration state. The draft itself stays at A₂.' },
]
const step = ref(0)
const current = computed(() => steps[step.value])
const artifact = computed(() => step.value < 2 ? 'A₁' : 'A₂')
const dialog = ref(null)
const detail = ref(null)
const timer = ref(null)
const labels = ['Added', 'Revised', 'Unchanged']

function status(i, j) {
  const before = steps[step.value - 1]?.versions[i][j]
  const now = current.value.versions[i][j]
  return !before || before === now ? 'Unchanged' : before === '0' ? 'Added' : 'Revised'
}
function select(index) {
  clearInterval(timer.value)
  timer.value = null
  step.value = index
}
function replay() {
  if (timer.value) return select(step.value)
  step.value = 0
  timer.value = setInterval(() => {
    if (++step.value === steps.length - 1) select(step.value)
  }, 3200)
}
onUnmounted(() => clearInterval(timer.value))
function inspect(title, fields) {
  select(step.value)
  detail.value = { title, fields }
  dialog.value.showModal()
}
function inspectItem(group, i, j) {
  const change = status(i,j)
  const version = current.value.versions[i][j]
  const text = change === 'Revised' ? `Revision ${version - 1} to ${version}` : change === 'Added' ? 'Added at this step' : 'Unchanged from the previous step'
  inspect(group.items[j], [group.title, step.value ? text : 'Initial state'])
}
</script>

<template>
  <figure aria-label="Collaboration state and artifact">
    <div class="legend">
      <span v-for="label in labels" :key="label"><i :class="label"></i>{{ label }}</span>
    </div>
    <div class="scene">
      <div class="wheel">
        <div v-for="(group,i) in groups" :key="group.title" class="group">
          <button class="heading" @click="inspect(group.title, group.fields)">{{ group.title }}</button>
          <template v-for="(item,j) in group.items" :key="item">
            <button v-if="current.versions[i][j] !== '0'" class="node"
              :aria-label="item + ', ' + status(i,j)" @click="inspectItem(group,i,j)">
              <i :class="status(i,j)"></i>{{ item }}
            </button>
          </template>
        </div>
      </div>
      <svg class="link" :class="{ reverse: step === 3 }" viewBox="0 0 90 20" aria-hidden="true">
        <path d="M3 10H86" :stroke-dasharray="step < 2 ? '3 5' : null" />
        <path v-if="step >= 2" d="M78 3L86 10L78 17" />
      </svg>
      <button class="paper" :class="{ draft: step >= 2 }" @click="inspect('Artifact ' + artifact, [current.detail])">
        <strong>Artifact {{ artifact }}</strong>
        <svg viewBox="0 0 120 68" aria-hidden="true">
          <path d="M5 9H115" />
          <path :class="{ Revised: step === 2 }" :d="step < 2 ? 'M5 34H66' : 'M5 34H96'" />
          <path v-if="step >= 2" :class="{ Added: step === 2 }" d="M5 59H78" />
        </svg>
      </button>
    </div>
    <div class="timeline" role="group" aria-label="Collaboration step">
      <button v-for="(_,i) in steps" :key="i" :aria-pressed="step === i" @click="select(i)">Step {{ i+1 }}</button>
      <button class="icon-button" :aria-label="timer ? 'Pause' : 'Replay'" @click="replay">
        <component :is="timer ? PauseIcon : ArrowPathIcon" aria-hidden="true" />
      </button>
    </div>
    <figcaption aria-live="polite">{{ current.note }}</figcaption>
    <dialog ref="dialog" aria-labelledby="field-title" @click.self="dialog.close()">
      <div v-if="detail">
        <button class="icon-button" aria-label="Close" @click="dialog.close()"><XMarkIcon /></button>
        <h3 id="field-title">{{ detail.title }}</h3>
        <p v-for="(field,i) in detail.fields" :key="field">
          <strong v-if="detail.title === groups[1].title">{{ i ? 'Commitment' : 'Understanding' }}</strong>
          {{ field }}
        </p>
      </div>
    </dialog>
  </figure>
</template>

<style scoped>
figure { margin-top: 32px; font-size: 14px; }
.legend, .legend span, .scene, .timeline, .node { display: flex; align-items: center; justify-content: center; }
.legend { gap: 20px; color: #515d57; }
.legend span, .node { gap: 9px; }
i { width: 10px; height: 10px; border: 1.5px solid #849089; border-radius: 50%; background: white; }
.Added { color: #395d94; }
.Revised { color: #ae522c; }
i.Added, i.Revised { background: currentColor; border-color: currentColor; }
i.Revised { outline: 1px solid currentColor; outline-offset: 2px; }
.scene { gap: 2%; margin: 22px auto; max-width: 760px; }
.wheel { position: relative; width: 60%; aspect-ratio: 1; border-radius: 50%; border: 1px solid #c9d2cd; background: linear-gradient(#eaf0eb 41%, #ccd6cf 41%, #ccd6cf calc(41% + 1px), transparent calc(41% + 1px)), linear-gradient(90deg,#f5f3ed calc(50% - .5px),#ccd6cf calc(50% - .5px),#ccd6cf calc(50% + .5px),#eff2f5 calc(50% + .5px)); container-type: inline-size; }
.group { position: absolute; width: 44%; top: 48%; left: 6%; display: grid; justify-items: center; font-size: clamp(12px,3.7cqw,15px); }
.group:first-child { top: 6%; left: 25%; width: 50%; }
.group:last-child { left: 50%; }
.heading { color: var(--accent); font-weight: 700; max-width: 36cqw; line-height: 1.25; min-height: 10cqw; margin-bottom: 1cqw; text-wrap: balance; }
.group:first-child .heading { min-height: 7cqw; }
.node { min-height: 7.6cqw; width: 8.25em; justify-content: flex-start; }
.node i { flex: none; }
.node:hover, .heading:hover { text-decoration: underline; text-underline-offset: 3px; }
.link { width: 12%; fill: none; stroke: #66746f; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.reverse { transform: rotate(180deg); }
.paper { width: 22%; padding: 4% 3%; background: white; border: 1px solid #b8c4bd; border-radius: 4px; color: var(--accent); }
.paper:hover { border-color: currentColor; }
.draft { box-shadow: 5px 5px #e6ebe7; }
.paper svg { margin-top: 18%; stroke: currentColor; color: #c4cdc8; stroke-width: 6; stroke-linecap: round; }
.timeline { gap: 12px; }
.timeline button:not(.icon-button) { padding: 10px; color: var(--accent); border-bottom: 2px solid transparent; }
.timeline button[aria-pressed=true] { border-color: currentColor; font-weight: bold; }
.timeline button:hover { background: #eaf0eb; }
figcaption { text-align: center; min-height: 3.2em; margin-top: 14px; }
dialog { margin: auto; width: min(90vw,420px); background: #fcfcfa; }
dialog > div { padding: 26px; }
dialog::backdrop { background: #14231d88; }
dialog button { float: right; margin: -10px -10px 8px 8px; }
dialog p { margin-top: 18px; }
dialog strong { display: block; }
@media(max-width:680px) {
  .scene { flex-direction: column; gap: 23px; }
  .wheel { width: min(100%,410px); }
  .link { width: 42px; height: 12px; transform: rotate(90deg); stroke-width: 3; }
  .reverse { transform: rotate(-90deg); }
  .paper { width: 174px; display: flex; align-items: center; justify-content: space-between; padding: 14px; }
  .paper svg { width: 50px; margin: 0; }
  .timeline { gap: 4px; }
  .timeline button:not(.icon-button) { padding: 10px 6px; }
  .legend { font-size: 13px; gap: 12px; }
}
</style>


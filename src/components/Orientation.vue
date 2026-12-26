<script setup>
import { ref } from 'vue'
import { orientation as project } from '@/data/projects'

const selected = ref(0)
</script>

<template>
  <article class="page-stack">
    <header>
      <h1>{{ project.title }}</h1>
      <p class="eyebrow">{{ project.type }} · 2026–present</p>
      <p>When I return to a project after a long exchange with AI, I can usually find the last message. What takes longer is figuring out why we got there, which decisions still hold, and what I wanted to do next.</p>
      <p>I’m studying how people stay oriented as their goals evolve, and how they can catch misunderstandings before those misunderstandings shape further work.</p>
    </header>
    <section>
      <h2>A preference became the entire brief</h2>
      <p>{{ project.context }}</p>
      <figure>
        <div class="switch" role="group" aria-label="Conversation record">
          <button v-for="(record, i) in project.records" :key="record.label"
            type="button" :aria-pressed="selected === i" @click="selected = i">
            {{ record.label }}
          </button>
        </div>
        <div class="records" aria-live="polite">
          <div v-for="(record, i) in project.records" :key="record.label" :class="{ inactive: selected !== i }">
            <h3>{{ record.label }}</h3>
            <dl>
              <div v-for="[label, value] in record.rows" :key="label">
                <dt>{{ label }}</dt>
                <dd>{{ value }}</dd>
              </div>
            </dl>
          </div>
        </div>
        <figcaption>{{ project.caption }}</figcaption>
      </figure>
      <p>The recorded statements could be traced back to the conversation, yet the feature list left out the original requests. This raised a question for the interface design. How could someone notice and correct that change while the work is still unfolding?</p>
    </section>
    <section>
      <h2>Research questions</h2>
      <h3>01 · Orientation</h3>
      <p>When and how do people lose their sense of direction during extended creative work with AI?</p>
      <h3>02 · Representation</h3>
      <p>Which aspects of the collaboration should be made explicit to help people stay oriented and maintain common ground with AI?</p>
      <h3>03 · Interaction</h3>
      <p>How do different ways of organizing and interacting with this information affect people’s ability to stay oriented, regain their bearings, and repair misunderstandings?</p>
    </section>
    <section>
      <h2>What should a workspace keep track of?</h2>
      <p>I’m developing a conceptual model that examines the same exchange from three perspectives.</p>
      <table>
        <thead><tr><th>Dimension</th><th>Question</th><th>Guitar tutor example</th></tr></thead>
        <tbody>
          <tr><th scope="row">Intent</th><td>What am I trying to achieve?</td><td>I want to become more independent as a guitarist.</td></tr>
          <tr><th scope="row">Understanding &amp; Commitment</th><td>How was a suggestion interpreted, and what did I agree to?</td><td>I liked the idea of live voice feedback if feasible. The original teaching requirements still mattered.</td></tr>
          <tr><th scope="row">Task State</th><td>Where does the work stand?</td><td>The initial teaching requirements are clear. The feasibility of live feedback remains open.</td></tr>
        </tbody>
      </table>
      <p>The artifact here is the app brief. Each step in the conversation can change the brief, the reasoning behind it, or both.</p>
      <p>An AI system can state how it interpreted a request. I want people to be able to compare that statement with their own words and with what the system actually does next.</p>
    </section>
    <section>
      <h2>From a record to an editable workspace</h2>
      <p class="eyebrow">Design concept</p>
      <p>I’m exploring a workspace where people can move between the conversation, a record of the collaboration, and the work itself. For example, I could ask which features I had actually requested, inspect the relevant exchange, and correct the brief before continuing.</p>
      <figure>
        <div class="concept">
          <div><h3>Conversation</h3><p>I’d like live voice feedback if it’s feasible.</p></div>
          <div><h3>Collaboration state</h3><p>Conditional preference. Feasibility unresolved.</p></div>
          <div><h3>App brief</h3><p>Keep progressive instruction, listening, and practice assignments in scope. List live voice feedback as an option.</p></div>
        </div>
        <figcaption>Proposed interaction, illustrated with the guitar tutor example. Wording is paraphrased.</figcaption>
      </figure>
    </section>
    <section>
      <h2>What I’ve tested and what comes next</h2>
      <h3>Prototype tests</h3>
      <p>I tested the recording process in design conversations about a vocabulary app and a guitar tutor. In a separate guitar tutor test, the prototype retained the three initial requests and kept later suggestions separate from accepted decisions. I’m still working on linking AI interpretations to the relevant user statements and tracking changes across turns.</p>
      <h3>Next study</h3>
      <p>I plan to compare ways of organizing the same material by task, question, or work artifact, alongside different visual layouts. I’ll examine whether people can explain where they left off, identify which decisions still apply, and correct a misinterpretation before continuing.</p>
      <h3>Open question</h3>
      <p>Does making these distinctions visible help people direct their work, or does maintaining the record become another task?</p>
    </section>
  </article>
</template>

<style scoped>
p { max-width: 72ch; }
h1 { max-width: 32ch; text-wrap: balance; }
h1, h2, p + p { margin-bottom: 14px; }
p + p { margin-top: 14px; }
section > h3 { margin: 22px 0 6px; }
figure, table { margin: 24px 0; }
figcaption { margin-top: 10px; }
.switch { display: flex; gap: 6px; margin-bottom: 12px; }
button { font-size: 13px; padding: 9px 12px; border: 1px solid #aaa; border-radius: 4px; }
button[aria-pressed=true] { background: #222; color: white; border-color: #222; box-shadow: inset 0 -3px #92c3a5; }
.records, .concept { display: grid; background: #f8f8f6; border: 1px solid var(--line); border-radius: 4px; }
.records > div { grid-area: 1 / 1; padding: 8px 22px; }
.records h3 { display: none; }
.inactive { visibility: hidden; }
dl > div { display: grid; grid-template-columns: 30% 1fr; gap: 16px; padding: 14px 0; }
dl > div + div, tr { border-top: 1px solid var(--line); }
dt, th { font-weight: 600; }
th, td { text-align: left; vertical-align: top; padding: 14px 16px 14px 0; }
thead { background: #f8f8f6; }
th:first-child { width: 24%; padding-left: 12px; }
th:nth-child(2) { width: 32%; }
.concept { grid-template-columns: 1fr 1fr 1.4fr; }
.concept > div { padding: 20px; }
.concept > div + div { border-left: 1px solid var(--line); }
.concept h3 { margin-bottom: 8px; }
@media (max-width: 800px) {
  .concept, dl > div { grid-template-columns: 1fr; gap: 4px; }
  .concept > div + div { border-left: none; border-top: 1px solid var(--line); }
  table, tbody, tr, td, th { display: block; }
  thead { display: none; }
  tr { padding: 14px 0; }
  th:first-child, td { width: auto; padding: 3px 0; }
  td:last-child { color: #555; }
}
@media print {
  .switch { display: none; }
  .records, .records h3, article { display: block; }
  .inactive { visibility: visible; }
  .records > div, tr { break-inside: avoid; }
  section { margin-top: 24px; }
}
</style>

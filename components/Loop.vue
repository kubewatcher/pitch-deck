<!-- Slide 4: the product's loop, from README "Life of an incident". The track stops at Approve: only a person closes
     the gap. Click 1: the approval. Click 2: the change is applied, checked and recorded. -->
<script setup lang="ts">
import { useSlideContext } from "@slidev/client";

const { $clicks } = useSlideContext();
const steps = [
  { icon: "i-lucide-bell", name: "Notice", text: "The agent sees a failure in your cluster." },
  { icon: "i-lucide-layers", name: "Group", text: "Twenty alarms become one incident." },
  { icon: "i-lucide-search", name: "Diagnose", text: "The AI finds the cause and cites its evidence." },
  { icon: "i-lucide-wrench", name: "Propose", text: "A typed fix, checked against your policy." },
  { icon: "i-lucide-user-check", name: "Approve", text: "One of your people says yes, or no." },
  { icon: "i-lucide-play", name: "Apply", text: "The old spec is saved, then the change runs." },
  { icon: "i-lucide-check-check", name: "Verify", text: "It waits until the change has taken." },
  { icon: "i-lucide-scroll-text", name: "Record", text: "Every step lands in the audit log." },
];
const state = (i: number) => (i < 4 ? "done" : i === 4 ? ($clicks.value >= 1 ? "done" : "wait") : $clicks.value >= 2 ? "done" : "todo");
</script>

<template>
  <div class="loop">
    <div class="track">
      <i class="seg first" />
      <i class="seg gap" :class="{ on: $clicks >= 1 }" />
      <i class="seg second" :class="{ on: $clicks >= 2 }" />
    </div>
    <div class="grid grid-cols-8 gap-3 relative">
      <div v-for="(s, i) in steps" :key="s.name" class="step" :data-state="state(i)" :style="{ transitionDelay: i > 4 ? `${(i - 5) * 180 + 200}ms` : '0ms' }">
        <span class="node"><i :class="s.icon" /></span>
        <span class="title-md mt-4">{{ s.name }}</span>
        <span class="body-sm text-on-surface-secondary mt-1">{{ s.text }}</span>
      </div>
    </div>
    <div class="note mt-14">
      <p class="build body-slide m-0" :class="{ off: $clicks >= 1 }"><span class="tag">Waiting for a person</span> Nothing past this point happens on its own.</p>
      <p class="build body-slide m-0 text-on-surface-secondary" :class="{ off: $clicks < 1 }">Or fix it yourself: the diagnosis is yours either way.</p>
    </div>
  </div>
</template>

<style scoped>
.loop {
  position: relative;
}
.track {
  position: absolute;
  top: 27px;
  left: calc(100% / 16);
  right: calc(100% / 16);
  height: 2px;
}
.seg {
  position: absolute;
  top: 0;
  height: 2px;
  background: var(--color-interactive);
  transform-origin: left;
  transition: transform var(--duration-draw) var(--easing-draw);
}
/* Up to Approve (4 of 7 gaps), then from Approve to Record. The gap before Approve is left for the person. */
.seg.first {
  left: 0;
  width: calc(100% * 3.55 / 7);
}
.seg.gap {
  left: calc(100% * 3.55 / 7);
  width: calc(100% * 0.45 / 7);
  background: var(--color-success);
  transform: scaleX(0);
}
.seg.gap.on {
  transform: scaleX(1);
}
.seg.second {
  left: calc(100% * 4 / 7);
  width: calc(100% * 3 / 7);
  transform: scaleX(0);
}
.seg.second.on {
  transform: scaleX(1);
}
.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: opacity var(--duration-slow) var(--easing-standard);
}
.node {
  width: 56px;
  height: 56px;
  border-radius: 9999px;
  display: grid;
  place-items: center;
  font-size: 24px;
  background: var(--color-surface);
  border: 1.5px solid var(--color-border-strong);
  color: var(--color-on-surface-muted);
  transition:
    background var(--duration-slow) var(--easing-standard),
    border-color var(--duration-slow) var(--easing-standard),
    color var(--duration-slow) var(--easing-standard);
  transition-delay: inherit;
}
.step[data-state="done"] .node {
  border-color: var(--color-interactive);
  color: var(--color-interactive);
}
.step[data-state="wait"] .node {
  border-color: var(--color-warning);
  background: var(--color-warning-container);
  color: var(--color-on-warning-container);
}
.step[data-state="todo"] {
  opacity: 0.45;
}
.note {
  display: grid;
}
.note > p {
  grid-area: 1 / 1;
}
.tag {
  font: 500 12px/16px var(--font-body);
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--color-on-warning-container);
  background: var(--color-warning-container);
  border-radius: var(--radius-xs);
  padding: 3px 8px;
  margin-right: 8px;
}
</style>

<!-- Slide 6: a proposed change on its way to the cluster, through the six checks (the same checks as the product page).
     Click 1: it passes the first three and waits for a person. Click 2: approved, it passes the rest. -->
<script setup lang="ts">
import { computed } from "vue";
import { useSlideContext } from "@slidev/client";

const { $clicks } = useSlideContext();
const gates = [
  { icon: "i-lucide-key-round", name: "Your RBAC", text: "Read only mode has no permission to change anything." },
  { icon: "i-lucide-shield", name: "The agent's gate", text: "Refuses a change on its own side before calling Kubernetes." },
  { icon: "i-lucide-sliders-horizontal", name: "Your policy", text: "Limits, cooldowns and namespaces, checked against live data." },
  { icon: "i-lucide-user-check", name: "Your approval", text: "Tied to the exact change. Edit it and approval resets." },
  { icon: "i-lucide-archive", name: "Snapshot", text: "The old spec is saved before anything changes." },
  { icon: "i-lucide-check-check", name: "Verify", text: "The result is checked; rollback is one approval away." },
];
const passed = computed(() => ($clicks.value >= 2 ? 6 : $clicks.value >= 1 ? 3 : 0));
// The card sits before the gate it is waiting at, or past the last one.
const cardLeft = computed(() => (passed.value === 0 ? 0 : passed.value === 3 ? 50 : 100));
const state = (i: number) => (i < passed.value ? "pass" : i === 3 && passed.value === 3 ? "wait" : "todo");
</script>

<template>
  <div>
    <div class="lane">
      <div class="rail" />
      <div class="card panel" :style="{ left: `calc(${cardLeft}% - ${cardLeft / 100 * 196}px)` }">
        <i class="i-lucide-wrench text-on-surface-muted" />
        <span><span class="body-sm font-semibold block">Change resources</span><span class="caption-xs text-on-surface-muted mono">Deployment/web</span></span>
      </div>
    </div>
    <div class="grid grid-cols-6 border-t border-l border-border-subtle">
      <div v-for="(g, i) in gates" :key="g.name" class="gate" :data-state="state(i)" :style="{ transitionDelay: `${(i % 3) * 120 + 200}ms` }">
        <div class="flex items-center justify-between">
          <span class="label-xs text-on-surface-muted">{{ String(i + 1).padStart(2, "0") }}</span>
          <i class="mark" :class="state(i) === 'pass' ? 'i-lucide-circle-check' : state(i) === 'wait' ? 'i-lucide-clock' : g.icon" />
        </div>
        <div class="title-md mt-3">{{ g.name }}</div>
        <div class="body-sm text-on-surface-secondary mt-1">{{ g.text }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lane {
  position: relative;
  height: 64px;
  margin-bottom: 16px;
}
.rail {
  position: absolute;
  left: 0;
  right: 0;
  top: 31px;
  border-top: 1.5px dashed var(--color-border-strong);
}
.card {
  position: absolute;
  top: 6px;
  width: 196px;
  height: 52px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  transition: left 900ms var(--easing-draw);
}
.gate {
  padding: 18px;
  border-right: 1px solid var(--color-border-subtle);
  border-bottom: 1px solid var(--color-border-subtle);
  background: var(--color-surface);
  transition: background var(--duration-slow) var(--easing-standard);
}
.mark {
  font-size: 20px;
  color: var(--color-on-surface-muted);
  transition: color var(--duration-slow) var(--easing-standard);
  transition-delay: inherit;
}
.gate[data-state="pass"] .mark {
  color: var(--color-success);
}
.gate[data-state="wait"] {
  background: var(--color-warning-container);
}
.gate[data-state="wait"] .mark {
  color: var(--color-on-warning-container);
}
</style>

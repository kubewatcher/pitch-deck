<!-- Slide 9: what happens when KubeWatcher is unreachable (README "What happens when something breaks").
     Click 1: the connection drops. Click 2: it comes back and the buffered signals arrive. -->
<script setup lang="ts">
import { computed } from "vue";
import { useSlideContext } from "@slidev/client";

const { $clicks } = useSlideContext();
const phase = computed(() => ($clicks.value >= 2 ? "back" : $clicks.value >= 1 ? "down" : "up"));
const rows = [
  ["We are unreachable", "The agent keeps the signals and reconnects. Incidents appear when we return."],
  ["The AI or its provider is down", "Incidents stay open and are diagnosed when it returns. Failed runs cost nothing."],
  ["Your credits run out", "Only the AI pauses. Detection, alerts and approvals keep working."],
];
</script>

<template>
  <div>
    <div class="scene" :data-phase="phase">
      <div class="box">
        <span class="label-xs text-on-surface-muted">Your cluster</span>
        <span class="state ok"><i class="i-lucide-circle-check" /> Workloads running</span>
        <span class="state" :class="phase === 'down' ? 'warn' : 'ok'">
          <i :class="phase === 'down' ? 'i-lucide-hard-drive-download' : 'i-lucide-radio'" />
          {{ phase === "down" ? "Agent keeps the signals" : phase === "back" ? "Agent sent what it kept" : "Agent connected" }}
        </span>
      </div>
      <div class="link">
        <svg viewBox="0 0 200 20" class="w-full"><line class="l" x1="0" y1="10" x2="200" y2="10" /></svg>
        <span class="cut i-lucide-unplug" />
        <span class="caption-xs text-on-surface-muted">{{ phase === "down" ? "connection lost" : "outbound mutual TLS" }}</span>
      </div>
      <div class="box">
        <span class="label-xs text-on-surface-muted">KubeWatcher</span>
        <span class="state" :class="phase === 'down' ? 'bad' : 'ok'"><i :class="phase === 'down' ? 'i-lucide-cloud-off' : 'i-lucide-cloud'" /> {{ phase === "down" ? "Unreachable" : "Online" }}</span>
        <span class="state" :class="phase === 'back' ? 'ok' : 'muted'"><i class="i-lucide-inbox" /> {{ phase === "back" ? "Incidents caught up" : "Waiting for signals" }}</span>
      </div>
    </div>
    <div class="mt-8">
      <div v-for="[when, what] in rows" :key="when" class="grid grid-cols-[300px_minmax(0,1fr)] gap-6 py-3 border-b border-border-subtle">
        <span class="body-md font-semibold">{{ when }}</span>
        <span class="body-md text-on-surface-secondary">{{ what }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scene {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 260px minmax(0, 1fr);
  align-items: center;
}
.box {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
}
.state {
  display: flex;
  align-items: center;
  gap: 10px;
  font: 600 16px/24px var(--font-body);
  transition: color var(--duration-slow) var(--easing-standard);
}
.state.ok {
  color: var(--color-success);
}
.state.warn {
  color: var(--color-warning);
}
.state.bad {
  color: var(--color-error);
}
.state.muted {
  color: var(--color-on-surface-muted);
}
.link {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 0 12px;
}
.l {
  stroke: var(--color-interactive);
  stroke-width: 2;
  stroke-dasharray: 200;
  transition: stroke-dashoffset var(--duration-draw) var(--easing-draw), stroke var(--duration-slow);
}
[data-phase="down"] .l {
  stroke: var(--color-error);
  stroke-dasharray: 6 8;
}
.cut {
  position: absolute;
  top: -4px;
  font-size: 22px;
  color: var(--color-error);
  opacity: 0;
  transition: opacity var(--duration-slow);
}
[data-phase="down"] .cut {
  opacity: 1;
}
</style>

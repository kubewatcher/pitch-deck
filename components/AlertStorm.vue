<!-- Slide 2: what a bad night looks like before KubeWatcher. Twenty sample alerts for one broken Deployment, named
     with failure types from the catalogue. Click 1: the rest arrive. Click 2: the count. -->
<script setup lang="ts">
import { computed } from "vue";
import { useSlideContext } from "@slidev/client";

const { $clicks } = useSlideContext();
const kinds: [string, string, number][] = [
  ["OOMKilled", "pod/web-7c9f6-", 6],
  ["FrequentRestarts", "pod/web-7c9f6-", 4],
  ["PodNotReady", "pod/web-7c9f6-", 4],
  ["CrashLoopBackOff", "pod/web-7c9f6-", 3],
  ["ServiceNoEndpoints", "service/web", 2],
  ["ProgressDeadlineExceeded", "deployment/web", 1],
];
const ids = ["x2kq", "m8tz", "q4vn", "h7rd", "p2lw", "c9sk"];
// Interleaved, as a pager shows them: whatever fires next.
const alerts = computed(() => {
  const queue = kinds.map(([type, target, n]) =>
    Array.from({ length: n }, (_, i) => ({ type, target: target.endsWith("-") ? target + ids[i] : target })),
  );
  const out: { type: string; target: string; time: string }[] = [];
  for (let round = 0; out.length < 20; round++)
    for (const q of queue) if (q[round]) out.push({ ...q[round], time: "" });
  // One alert every 17 seconds from 02:14:00.
  return out.map((a, i) => {
    const t = 14 * 60 + i * 17;
    return { ...a, time: `02:${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}` };
  });
});
const shown = computed(() => ($clicks.value >= 1 ? 20 : 6));
</script>

<template>
  <div class="panel overflow-hidden">
    <div class="flex items-center justify-between px-4 py-2 border-b border-border-subtle bg-surface-elevated">
      <span class="label-xs text-on-surface-secondary">Pager</span>
      <span class="label-xs text-on-surface-muted">Sample alerts</span>
    </div>
    <ul class="storm m-0 px-4 py-2">
      <li v-for="(a, i) in alerts" :key="i" class="build" :class="{ off: i >= shown }" :style="{ transitionDelay: `${Math.max(0, i - 6) * 45}ms` }">
        <span class="text-on-surface-muted">{{ a.time }}</span>
        <i class="dot" />
        <span class="font-semibold">{{ a.type }}</span>
        <span class="text-on-surface-secondary truncate">{{ a.target }}</span>
      </li>
    </ul>
    <div class="build px-4 py-3 border-t border-border-subtle flex items-baseline gap-3" :class="{ off: $clicks < 2 }">
      <span class="figure-lg">20 alerts</span>
      <span class="body-md text-on-surface-secondary">for one broken Deployment, <code>web</code></span>
    </div>
  </div>
</template>

<style scoped>
.storm li {
  display: grid;
  grid-template-columns: 64px 10px 220px minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  font: 400 13px/19px var(--font-mono);
  padding: 0;
  margin: 0;
}
.storm li::before {
  display: none;
}
.dot {
  width: 7px;
  height: 7px;
  border-radius: 9999px;
  background: var(--color-error);
}
</style>

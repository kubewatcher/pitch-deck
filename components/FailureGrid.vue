<!-- Slide 10: the 21 failure types (the same list as the product page, checked there against
     docs/agent/failure-catalog.md), grouped, with what it does not watch yet. Groups settle in on arrival. -->
<script setup lang="ts">
const groups: { name: string; items: [string, string][] }[] = [
  { name: "Pods", items: [
    ["OOMKilled", "out of memory"], ["CrashLoopBackOff", "keeps crashing"], ["ImagePullBackOff", "image will not pull"],
    ["ContainerConfigError", "missing config or secret"], ["PodNotReady", "failing readiness"], ["PodFailed", "failed or evicted"],
    ["FrequentRestarts", "restarting often"], ["StuckContainerCreating", "stuck starting"], ["StuckTerminating", "stuck stopping"],
    ["Unschedulable", "no node fits"],
  ] },
  { name: "Rollouts", items: [["ProgressDeadlineExceeded", "rollout stuck"], ["ReplicaFailure", "replicas not created"], ["UnavailableReplicas", "replicas not ready"]] },
  { name: "Jobs", items: [["JobFailed", "job failed"], ["JobStuck", "job not running"]] },
  { name: "Nodes", items: [["NodeNotReady", "node down"], ["NodePressure", "under pressure"]] },
  { name: "Storage and scaling", items: [["PVCPending", "volume not bound"], ["HPAFailing", "autoscaler stuck"]] },
  { name: "Network", items: [["ServiceNoEndpoints", "no ready pods"], ["IngressBackendMissing", "missing backend"]] },
];
</script>

<template>
  <div class="grid grid-cols-3 gap-8 items-start">
    <div v-for="(col, c) in [[0], [1, 2, 4], [3, 5]]" :key="c" class="flex flex-col gap-6">
      <div v-for="g in col" :key="g" class="group" :style="{ '--i': g }">
        <div class="label-xs text-on-surface-muted pb-2 border-b border-border-strong">{{ groups[g].name }}</div>
        <div v-for="[t, gloss] in groups[g].items" :key="t" class="row"><span class="mono">{{ t }}</span><span class="body-sm text-on-surface-secondary">{{ gloss }}</span></div>
      </div>
      <div v-if="c === 2" class="group later" :style="{ '--i': 6 }">
        <div class="label-xs text-on-surface-muted">Not watched yet</div>
        <p class="body-sm text-on-surface-secondary mt-2 mb-0">Application signals: 5xx rates, latency, certificate expiry. Alerts in Slack.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 5px 0;
  border-bottom: 1px solid var(--color-border-subtle);
}
.row .mono {
  white-space: nowrap;
  font-size: 13px;
  line-height: 20px;
}
.later {
  border: 1px dashed var(--color-border-strong);
  border-radius: var(--radius-sm);
  padding: 10px 12px;
}
@media (prefers-reduced-motion: no-preference) {
  .group {
    animation: settle var(--duration-slow) var(--easing-standard) both;
    animation-delay: calc(var(--i) * var(--duration-stagger) + 200ms);
  }
}
@keyframes settle {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}
</style>

<!-- Slide 7: what crosses the cluster boundary (docs/security/data-and-privacy.md). Click 1: what is sent. Click 2:
     what never is. Click 3: the honest note about logs. -->
<script setup lang="ts">
import { useSlideContext } from "@slidev/client";

const { $clicks } = useSlideContext();
const sent = [
  ["Status of failing objects", "phase, conditions, restarts, reasons"],
  ["Their recent events", "up to 50 per object"],
  ["Names of up to 5 pods", "of a failing workload"],
  ["Logs, when the AI asks", "last 500 lines, up to 256 KiB a container"],
];
const never = ["Specs and pod templates", "Environment variables", "ConfigMaps", "Secrets", "Anything that is healthy"];
</script>

<template>
  <div>
    <div class="grid grid-cols-[300px_120px_minmax(0,1fr)] items-stretch">
      <div class="cluster">
        <span class="label-xs text-on-surface-muted">Your cluster</span>
        <div class="mt-4 flex flex-col gap-2">
          <span class="obj"><i class="i-lucide-box" /> agent <span class="caption-xs text-on-surface-muted ml-auto">read only</span></span>
          <span class="obj bad"><i class="i-lucide-box" /> Deployment/web <span class="caption-xs ml-auto">failing</span></span>
          <span class="obj"><i class="i-lucide-box" /> Deployment/api</span>
          <span class="obj"><i class="i-lucide-key-round" /> Secrets</span>
          <span class="obj"><i class="i-lucide-file-cog" /> ConfigMaps</span>
        </div>
        <p class="caption-xs text-on-surface-muted mt-4 mb-0">You choose the namespaces and labels it watches.</p>
      </div>
      <div class="flex flex-col justify-center items-center gap-2 px-2">
        <svg viewBox="0 0 100 12" class="w-full arrow"><line x1="2" y1="6" x2="92" y2="6" /><path d="M86 1 L94 6 L86 11" /></svg>
        <span class="caption-xs text-on-surface-muted text-center">one outbound<br />mutual TLS<br />connection</span>
      </div>
      <div class="grid grid-cols-2 gap-6">
        <div class="build" :class="{ off: $clicks < 1 }">
          <div class="label-xs text-on-surface-muted pb-2 border-b border-border-strong">Sent</div>
          <div v-for="[what, bound] in sent" :key="what" class="py-3 border-b border-border-subtle">
            <div class="body-md font-semibold">{{ what }}</div>
            <div class="body-sm text-on-surface-secondary">{{ bound }}</div>
          </div>
        </div>
        <div class="build" :class="{ off: $clicks < 2 }">
          <div class="label-xs text-on-surface-muted pb-2 border-b border-border-strong">Never sent</div>
          <div v-for="what in never" :key="what" class="py-3 border-b border-border-subtle body-md text-on-surface-muted line-through">{{ what }}</div>
        </div>
      </div>
    </div>
    <p class="build note mt-6 mb-0" :class="{ off: $clicks < 3 }">
      <i class="i-lucide-triangle-alert" /> Logs are sent as your workloads wrote them, without redaction. If a cluster's logs must never leave, do not connect that cluster.
    </p>
  </div>
</template>

<style scoped>
.cluster {
  border: 1.5px dashed var(--color-border-strong);
  border-radius: var(--radius-lg);
  padding: 18px;
}
.obj {
  display: flex;
  align-items: center;
  gap: 8px;
  font: 400 14px/20px var(--font-mono);
  padding: 8px 10px;
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
}
.obj.bad {
  border-color: var(--color-error);
  color: var(--color-error);
}
.arrow line,
.arrow path {
  stroke: var(--color-interactive);
  stroke-width: 1.5;
  fill: none;
}
.note {
  display: flex;
  align-items: center;
  gap: 10px;
  font: 400 16px/24px var(--font-body);
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  color: var(--color-on-warning-container);
  background: var(--color-warning-container);
}
</style>

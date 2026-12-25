<!-- Investor slide 9: price against cost for one routine diagnosis, on one scale. Cost is the first measurement
     (PLAN.md, 2026-11-15: 9 runs, small tier, demo failures); the price is the recommended credit, not decided. -->
<script setup lang="ts">
import { useSlideContext } from "@slidev/client";

const { $clicks } = useSlideContext();
const W = 420;
const price = 0.1;
const cost = 0.0078;
</script>

<template>
  <div class="panel p-6">
    <div class="label-xs text-on-surface-muted">One routine diagnosis · 1 credit</div>
    <div class="flex flex-col gap-5 mt-6">
      <div class="build" :class="{ off: $clicks < 1 }">
        <div class="flex justify-between body-sm text-on-surface-secondary"><span>Credit price, recommended</span><span class="font-semibold text-on-surface">$0.10</span></div>
        <div class="bar mt-2" :style="{ width: `${W}px` }" />
      </div>
      <div class="build" :class="{ off: $clicks < 2 }">
        <div class="flex justify-between body-sm text-on-surface-secondary" :style="{ width: `${W}px` }"><span>AI cost, measured</span><span class="font-semibold text-on-surface">$0.0078</span></div>
        <div class="bar cost mt-2" :style="{ width: `${(W * cost) / price}px` }" />
      </div>
    </div>
    <div class="build mt-6 pt-5 border-t border-border-subtle" :class="{ off: $clicks < 3 }">
      <span class="figure-lg">≈ 92%</span> <span class="body-md text-on-surface-secondary">gross margin on a routine run</span>
      <p class="caption-xs text-on-surface-muted mt-2 mb-0">First measurement: 9 runs on demo failures. Complex runs (3 credits) estimated at 78% to 87%. Before payment fees.</p>
    </div>
  </div>
</template>

<style scoped>
.bar {
  height: 20px;
  border-radius: 0 4px 4px 0;
  background: var(--color-interactive);
}
.bar.cost {
  min-width: 4px;
  background: var(--color-on-surface-muted);
}
</style>

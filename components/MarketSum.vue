<!-- Investor slide 10: the bottom up market, as a sum whose terms are still TODO. Fill a term only from a counted,
     sourced number. -->
<script setup lang="ts">
import { useSlideContext } from "@slidev/client";

defineProps<{ teams?: string; perYear?: string; total?: string }>();
const { $clicks } = useSlideContext();
</script>

<template>
  <div class="panel p-6">
    <div class="flex items-end gap-4">
      <div class="build term" :class="{ off: $clicks < 1 }">
        <span class="caption-xs text-on-surface-muted">Teams running Kubernetes in production with one or two people on call</span>
        <span v-if="teams" class="figure-lg">{{ teams }}</span><span v-else class="slot"><Todo>count and source</Todo></span>
      </div>
      <span class="op build" :class="{ off: $clicks < 2 }">×</span>
      <div class="build term" :class="{ off: $clicks < 2 }">
        <span class="caption-xs text-on-surface-muted">What one team pays a year: plan and credits</span>
        <span v-if="perYear" class="figure-lg">{{ perYear }}</span><span v-else class="slot"><Todo>average, from pilots</Todo></span>
      </div>
      <span class="op build" :class="{ off: $clicks < 3 }">=</span>
      <div class="build term" :class="{ off: $clicks < 3 }">
        <span class="caption-xs text-on-surface-muted">First market, a year</span>
        <span v-if="total" class="figure-lg">{{ total }}</span><span v-else class="slot"><Todo>the product</Todo></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.term {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.slot {
  height: 48px;
  display: flex;
  align-items: center;
}
.op {
  font: 500 28px/48px var(--font-display);
  color: var(--color-on-surface-muted);
}
</style>

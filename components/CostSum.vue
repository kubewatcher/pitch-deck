<!-- Slide 3: the buyer's own sum. Fields stay empty: we quote no saving. -->
<script setup lang="ts">
import { useSlideContext } from "@slidev/client";

const { $clicks } = useSlideContext();
const lines = [
  ["Hours of downtime a year", "What an hour of downtime costs you", "The share a faster diagnosis cuts"],
  ["Engineer hours on incidents a year", "What an hour of their time costs"],
];
</script>

<template>
  <div class="panel p-8">
    <div v-for="(line, l) in lines" :key="l" class="build flex items-end gap-4 mb-6" :class="{ off: $clicks < l }">
      <span v-if="l > 0" class="op w-6">+</span>
      <span v-else class="w-6" />
      <template v-for="(term, t) in line" :key="term">
        <span v-if="t > 0" class="op">×</span>
        <span class="field">
          <span class="caption-xs text-on-surface-muted">{{ term }}</span>
          <span class="blank">your number</span>
        </span>
      </template>
    </div>
    <div class="build flex items-center gap-4 pt-6 border-t border-border-strong" :class="{ off: $clicks < 2 }">
      <span class="op w-6">=</span>
      <span class="title-md">What faster answers are worth to you in a year</span>
      <span class="ml-auto body-md text-on-surface-secondary">Compare it with the price of a plan.</span>
    </div>
  </div>
</template>

<style scoped>
.op {
  font: 500 28px/40px var(--font-display);
  color: var(--color-on-surface-muted);
  text-align: center;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  min-width: 0;
}
.blank {
  height: 40px;
  display: flex;
  align-items: center;
  padding: 0 12px;
  border: 1px dashed var(--color-border-strong);
  border-radius: var(--radius-sm);
  font: 400 14px/20px var(--font-body);
  color: var(--color-on-surface-muted);
}
</style>

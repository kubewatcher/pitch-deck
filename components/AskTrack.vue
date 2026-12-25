<!-- Investor slide 12: the raise and what it reaches. Every value is a prop; unset ones show TODO. No valuation,
     cap or terms (YC). -->
<script setup lang="ts">
import { useSlideContext } from "@slidev/client";

defineProps<{ amount?: string; runway?: string; milestones?: { when: string; what: string; spend: string }[] }>();
const { $clicks } = useSlideContext();
</script>

<template>
  <div class="grid grid-cols-[minmax(0,3fr)_minmax(0,7fr)] gap-14">
    <div>
      <div class="label-xs text-on-surface-muted">Raising</div>
      <div class="mt-3"><span v-if="amount" class="figure-lg">{{ amount }}</span><Todo v-else>amount and instrument</Todo></div>
      <div class="label-xs text-on-surface-muted mt-8">Runway</div>
      <div class="mt-3"><span v-if="runway" class="figure-lg">{{ runway }}</span><Todo v-else>months</Todo></div>
    </div>
    <div class="relative pt-2">
      <div class="track"><span class="fill" :style="{ width: $clicks < 1 ? '0%' : '100%' }" /></div>
      <div class="grid grid-cols-3 gap-6 mt-6">
        <div v-for="i in 3" :key="i" class="build" :class="{ off: $clicks < 1 }" :style="{ transitionDelay: `${i * 160}ms` }">
          <span class="dot" />
          <div class="label-xs text-on-surface-muted mt-4">{{ milestones?.[i - 1]?.when ?? `Month ${i * 6}` }}</div>
          <div class="title-md mt-2"><template v-if="milestones?.[i - 1]">{{ milestones[i - 1].what }}</template><Todo v-else>milestone</Todo></div>
          <div class="body-sm text-on-surface-secondary mt-2"><template v-if="milestones?.[i - 1]">{{ milestones[i - 1].spend }}</template><Todo v-else>use of funds</Todo></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.track {
  height: 2px;
  background: var(--color-border-subtle);
}
.fill {
  display: block;
  height: 100%;
  background: var(--color-interactive);
  transition: width var(--duration-draw) var(--easing-draw);
}
.dot {
  display: block;
  width: 12px;
  height: 12px;
  margin-top: -31px;
  border-radius: 9999px;
  background: var(--color-surface);
  border: 2px solid var(--color-interactive);
}
</style>

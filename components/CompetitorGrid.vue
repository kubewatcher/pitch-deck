<!-- Investor slide 8: the market as a 3 × 3 grid, Placement is our reading of public
     material; the sources are on the appendix slide. -->
<script setup lang="ts">
import { useSlideContext } from "@slidev/client";

const { $clicks } = useSlideContext();
const cols = ["Sold to the enterprise", "Inside a platform you already pay for", "Self serve, for a small team"];
const rows = ["Acts on its own", "A person approves the change", "Advises only"];
const cells: string[][][] = [
  [["Resolve AI", "Komodor"], ["Azure SRE Agent"], []],
  [[], [], ["Metoro (fix pull requests)", "KubeWatcher"]],
  [["Traversal", "Causely"], ["Datadog Bits AI", "AWS DevOps Agent", "PagerDuty SRE Agent"], ["HolmesGPT", "K8sGPT"]],
];
</script>

<template>
  <div>
    <div class="grid grid-cols-[180px_repeat(3,minmax(0,1fr))]">
      <span />
      <span v-for="c in cols" :key="c" class="label-xs text-on-surface-muted px-4 pb-3">{{ c }}</span>
      <template v-for="(row, r) in rows" :key="row">
        <span class="body-md font-semibold pr-4 py-4 border-t border-border-subtle">{{ row }}</span>
        <div
          v-for="(names, c) in cells[r]"
          :key="c"
          class="cell"
          :class="{ ours: names.includes('KubeWatcher') && $clicks >= 1 }"
        >
          <span
            v-for="n in names"
            :key="n"
            class="name"
            :class="{ us: n === 'KubeWatcher' }"
          >{{ n }}</span>
        </div>
      </template>
    </div>
    <p class="caption-xs text-on-surface-muted mt-4 mb-0">Our reading of each vendor's public material, December 2026. Sources in the appendix.</p>
  </div>
</template>

<style scoped>
.cell {
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 8px;
  min-height: 92px;
  padding: 16px;
  border-top: 1px solid var(--color-border-subtle);
  border-left: 1px solid var(--color-border-subtle);
  transition: background-color var(--duration-slow) var(--easing-standard), box-shadow var(--duration-slow) var(--easing-standard);
}
.cell.ours {
  background: var(--color-selected-surface);
  box-shadow: inset 0 0 0 2px var(--color-interactive);
  border-radius: var(--radius-sm);
}
.name {
  padding: 4px 10px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border-subtle);
  background: var(--color-surface);
  font: 400 15px/22px var(--font-body);
  color: var(--color-on-surface-secondary);
}
.name.us {
  border-color: var(--color-interactive);
  color: var(--color-on-surface);
  font-weight: 600;
}
</style>

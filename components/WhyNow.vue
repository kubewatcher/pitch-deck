<!-- Investor slide 6: the category forms. Two bars on one 0–100% scale; the 2029 bar is a forecast, so it is hatched.
     Source: Gartner's 2026 Market Guide for AI SRE Tooling as quoted by vendors. -->
<script setup lang="ts">
import { useSlideContext } from "@slidev/client";

const { $clicks } = useSlideContext();
const H = 300;
</script>

<template>
  <div class="grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-14 items-end">
    <figure class="m-0">
      <div class="label-xs text-on-surface-muted mb-4">Enterprises using AI SRE tooling</div>
      <div class="flex items-end gap-10 pl-2 border-b border-border-strong" :style="{ height: `${H + 40}px` }">
        <div class="col">
          <span class="val">under 5%</span>
          <span class="bar" :style="{ height: `${H * 0.05}px` }" />
        </div>
        <div class="col">
          <span class="val build" :class="{ off: $clicks < 1 }">85%</span>
          <span class="bar forecast grow" :style="{ height: $clicks < 1 ? '4px' : `${H * 0.85}px` }" />
        </div>
      </div>
      <div class="flex gap-10 pl-2 mt-2">
        <span class="col body-sm text-on-surface-secondary">2025</span>
        <span class="col body-sm text-on-surface-secondary">2029, forecast</span>
      </div>
      <figcaption class="caption-xs text-on-surface-muted mt-5">Gartner, Market Guide for AI SRE Tooling (2026), as quoted in vendor summaries.</figcaption>
    </figure>
    <div class="flex flex-col gap-4 pb-12">
      <p class="body-slide text-on-surface-secondary m-0">Adoption starts with analysis and advice, and widens to fixing things once accuracy and safety controls are proven.</p>
      <div class="build grid grid-cols-2 gap-4 mt-4" :class="{ off: $clicks < 2 }">
        <div class="panel p-4"><div class="label-xs text-on-surface-muted">Resolve AI · Apr 2026</div><div class="figure-lg mt-2">$1.5B</div><div class="body-sm text-on-surface-secondary">valuation, $40M round</div></div>
        <div class="panel p-4"><div class="label-xs text-on-surface-muted">Traversal · Nov 2026</div><div class="figure-lg mt-2">$1B</div><div class="body-sm text-on-surface-secondary">valuation, $120M round</div></div>
      </div>
      <p class="build caption-xs text-on-surface-muted m-0" :class="{ off: $clicks < 2 }">TechCrunch, SiliconANGLE. Both sell to large enterprises.</p>
    </div>
  </div>
</template>

<style scoped>
.col {
  width: 140px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}
.val {
  font: 600 24px/32px var(--font-body);
  color: var(--color-on-surface);
}
.bar {
  width: 100%;
  border-radius: 4px 4px 0 0;
  background: var(--color-interactive);
}
.forecast {
  background: repeating-linear-gradient(135deg, var(--color-interactive) 0 6px, color-mix(in srgb, var(--color-interactive) 35%, transparent) 6px 12px);
}
.grow {
  transition: height var(--duration-draw) var(--easing-draw);
}
</style>

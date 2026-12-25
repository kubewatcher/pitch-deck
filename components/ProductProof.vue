<!-- Investor slide 4: the real incident screen with the three things a buyer reads first, pinned by number.
     Callout positions are fractions of the 1440×900 capture (same regions as IncidentWalk's crops). -->
<script setup lang="ts">
import { computed } from "vue";
import { useDarkMode, useSlideContext } from "@slidev/client";

const { $clicks } = useSlideContext();
const { isDark } = useDarkMode();
const src = computed(() => `${import.meta.env.BASE_URL}shots/incident-${isDark.value ? "dark" : "light"}.webp`);
const pins = [
  { n: 1, y: 32, text: "The cause, in one line" },
  { n: 2, y: 54, text: "The evidence it read" },
  { n: 3, y: 74, text: "The exact change, waiting for a person" },
];
</script>

<template>
  <div class="grid grid-cols-[620px_minmax(0,1fr)] gap-12 items-center">
    <figure class="m-0 relative overflow-hidden rounded-[var(--radius-xl)] border border-border-strong bg-surface frame">
      <img :src="src" alt="An incident page: the AI's diagnosis of an out of memory failure, its evidence and the proposed change" class="block w-full" />
      <span
        v-for="(p, i) in pins"
        :key="p.n"
        class="pin build"
        :class="{ off: $clicks < i + 1 }"
        :style="{ top: `${p.y}%` }"
      >{{ p.n }}</span>
    </figure>
    <div class="flex flex-col gap-5">
      <div v-for="(p, i) in pins" :key="p.n" class="build flex gap-3 items-baseline" :class="{ off: $clicks < i + 1 }">
        <span class="num">{{ p.n }}</span><span class="title-md">{{ p.text }}</span>
      </div>
      <div class="border-t border-border-subtle pt-5 flex flex-col gap-2 body-md text-on-surface-secondary">
        <span>Live at <span class="mono text-on-surface">kubewatcher.com</span></span>
        <span>One Helm command to install</span>
        <span>21 Kubernetes failure types</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.frame {
  box-shadow: 0 0 96px color-mix(in srgb, var(--palette-copper-400) 14%, transparent);
}
.pin,
.num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 9999px;
  background: var(--color-interactive);
  color: var(--color-on-primary);
  font: 600 14px/1 var(--font-body);
  flex: none;
}
.pin {
  position: absolute;
  left: 7%;
  translate: 0 -50%;
  box-shadow: 0 0 0 3px var(--color-surface);
}
</style>

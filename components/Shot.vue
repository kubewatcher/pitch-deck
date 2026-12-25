<!-- A real dashboard screen in the product page's browser frame , in the deck's theme. The screens
     are the product page's captures, <name>-light.webp and <name>.webp (saved here as <name>-dark.webp), captured from the
     mock app; retake them there and copy them here. -->
<script setup lang="ts">
import { computed } from "vue";
import { useDarkMode } from "@slidev/client";

const props = withDefaults(
  defineProps<{ name: string; alt: string; label?: string; height?: number; focus?: string }>(),
  { height: 420, focus: "top left" },
);
const { isDark } = useDarkMode();
const src = computed(() => `${import.meta.env.BASE_URL}shots/${props.name}-${isDark.value ? "dark" : "light"}.webp`);
</script>

<template>
  <figure class="m-0 overflow-hidden rounded-[var(--radius-xl)] border border-border-strong bg-surface shot">
    <div class="flex items-center gap-4 px-4 py-2 border-b border-border-subtle bg-surface-elevated">
      <span class="flex gap-2"><i /><i /><i /></span>
      <span v-if="label" class="body-sm font-medium text-on-surface-secondary">{{ label }}</span>
      <span class="ml-auto label-xs text-on-surface-muted">Sample data</span>
    </div>
    <img :src="src" :alt="alt" class="block w-full object-cover" :style="{ height: `${height}px`, objectPosition: focus }" />
  </figure>
</template>

<style scoped>
.shot {
  box-shadow: 0 0 96px color-mix(in srgb, var(--palette-copper-400) 14%, transparent);
}
.shot i {
  width: 12px;
  height: 12px;
  border-radius: 9999px;
  background: var(--color-border-strong);
}
</style>

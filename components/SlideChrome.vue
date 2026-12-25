<!-- The eyebrow at the top (from the slide's `kicker`) and the footer with the logo and the page number. -->
<script setup lang="ts">
import { computed } from "vue";
import { useNav, useSlideContext } from "@slidev/client";

const { $page, $frontmatter } = useSlideContext();
const { total } = useNav();
const kicker = computed(() => $frontmatter.kicker as string | undefined);
</script>

<template>
  <header v-if="kicker" class="absolute top-0 left-0 right-0 px-16 pt-8 eyebrow">{{ kicker }}</header>
  <footer class="absolute bottom-0 left-0 right-0 px-16 pb-6 flex items-center justify-between caption-xs text-on-surface-muted">
    <span class="flex items-center gap-2"><LogoTile class="w-4 h-4" />KubeWatcher</span>
    <span class="tabular-nums">{{ $page }} / {{ total }}</span>
  </footer>
</template>

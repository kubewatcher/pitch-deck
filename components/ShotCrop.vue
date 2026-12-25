<!-- A region of a real dashboard capture (1440 x 900, the product's dashboard captures), in the deck's theme. `region` is
     [x, y, width, height] in the capture's pixels; the crop is scaled to `width`. -->
<script setup lang="ts">
import { computed } from "vue";
import { useDarkMode } from "@slidev/client";

const props = withDefaults(defineProps<{ name: string; region: [number, number, number, number]; width?: number; alt: string }>(), { width: 640 });
const { isDark } = useDarkMode();
const src = computed(() => `${import.meta.env.BASE_URL}shots/${props.name}-${isDark.value ? "dark" : "light"}.webp`);
const scale = computed(() => props.width / props.region[2]);
</script>

<template>
  <div class="crop" :style="{ width: `${width}px`, height: `${region[3] * scale}px` }">
    <img :src="src" :alt="alt" :style="{ width: `${1440 * scale}px`, left: `${-region[0] * scale}px`, top: `${-region[1] * scale}px` }" />
  </div>
</template>

<style scoped>
.crop {
  position: relative;
  overflow: hidden;
  max-width: 100%;
}
.crop img {
  position: absolute;
  max-width: none;
}
</style>

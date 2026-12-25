<!-- One idea in display type, left aligned. -->
<template>
  <div class="slidev-layout statement relative flex flex-col justify-center">
    <SlideChrome />
    <slot />
  </div>
</template>

<style scoped>
.statement :deep(h1) {
  font: 600 68px/74px var(--font-display);
  letter-spacing: -2px;
  max-width: 18ch;
  margin-bottom: 24px;
}
.statement :deep(p) {
  color: var(--color-on-surface-secondary);
  max-width: 46ch;
}
</style>

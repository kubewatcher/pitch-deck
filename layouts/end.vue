<template>
  <div class="slidev-layout end relative flex flex-col">
    <Wordmark />
    <div class="mt-auto mb-auto"><slot /></div>
    <div class="flex justify-between caption-xs text-on-surface-muted border-t border-border-subtle pt-4">
      <span>{{ $frontmatter.meta }}</span>
      <span>kubewatcher.com</span>
    </div>
  </div>
</template>

<style scoped>
.end :deep(h1) {
  font: 600 68px/74px var(--font-display);
  letter-spacing: -2px;
  max-width: 16ch;
  margin-bottom: 20px;
}
.end :deep(p) {
  color: var(--color-on-surface-secondary);
  max-width: 44ch;
}
</style>

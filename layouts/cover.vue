<!-- Like the product page's hero, in the light theme: eyebrow, display headline, text, the promises; a real screen
     on the right. Extra content goes in `::right::`. -->
<template>
  <div class="slidev-layout cover relative overflow-hidden flex flex-col">
    <Wordmark />
    <div class="mt-auto mb-auto max-w-[640px] relative z-1">
      <slot />
    </div>
    <div class="absolute right-[-120px] top-[150px] w-[620px]">
      <slot name="right" />
    </div>
  </div>
</template>

<style scoped>
.cover :deep(h1) {
  font: 600 68px/74px var(--font-display);
  letter-spacing: -2px;
  max-width: 15ch;
  margin: 16px 0 24px;
}
.cover :deep(p) {
  color: var(--color-on-surface-secondary);
  max-width: 34em;
}
</style>

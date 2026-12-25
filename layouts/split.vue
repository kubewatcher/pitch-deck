<!-- Text on the left, a screen or a picture on the right (`::right::`). -->
<template>
  <div class="slidev-layout split relative pt-[88px] grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12">
    <SlideChrome />
    <div class="min-w-0"><slot /></div>
    <div class="min-w-0"><slot name="right" /></div>
  </div>
</template>
